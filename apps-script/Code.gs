/**
 * ============================================================================
 * GOOGLE APPS SCRIPT BACKEND - PMII RAYON AN-NABAH KOMISARIAT ITS MANDALA
 * ============================================================================
 * Fitur:
 * 1. CMS Konten Website (mengubah seluruh konten & tulisan website)
 * 2. Manajemen Berita & Portal Literasi
 * 3. Manajemen Struktur Kepengurusan & Ketua Umum Terdahulu
 * 4. Database & Pendataan Alumni / Demisioner (wajib verifikasi Google Sign-In)
 * 5. Verifikasi Admin -> Auto-generate Username & Password + Kirim Email
 * 6. Autentikasi Login Admin & Anggota/Alumni
 * ============================================================================
 */

const SPREADSHEET_ID = ''; // Kosongkan jika script dibuat dari Google Sheets (Container-bound), atau isi ID Spreadsheet

function getSS() {
  if (SPREADSHEET_ID) {
    return SpreadsheetApp.openById(SPREADSHEET_ID);
  }
  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) return active;
  // Jika standalone dan belum punya spreadsheet, buat otomatis & simpan ID di ScriptProperties
  const props = PropertiesService.getScriptProperties();
  let savedId = props.getProperty('AUTO_SS_ID');
  if (savedId) {
    try { return SpreadsheetApp.openById(savedId); } catch (e) {}
  }
  const newSS = SpreadsheetApp.create('Database CMS PMII Rayon An-Nabah');
  props.setProperty('AUTO_SS_ID', newSS.getId());
  return newSS;
}

function ensureSheet(name, headers) {
  const ss = getSS();
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    if (headers && headers.length) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#003366').setFontColor('#FFD700');
      sheet.setFrozenRows(1);
    }
  }
  return sheet;
}

function initDatabase() {
  ensureSheet('CMS_Content', ['key', 'json_value', 'updated_at']);
  ensureSheet('Berita_Literasi', ['id', 'judul', 'kategori', 'ringkasan', 'konten', 'gambar', 'penulis', 'tanggal', 'link_eksternal']);
  ensureSheet('Struktur', ['id', 'tipe', 'nama', 'jabatan', 'foto', 'ig', 'fb', 'x', 'linkedin', 'urutan']);
  ensureSheet('Alumni_Demisioner', ['id', 'nama', 'angkatan', 'telepon', 'alamat', 'status', 'jurusan', 'foto', 'email_google', 'verifikasi', 'ttl', 'jenjang', 'pekerjaan', 'bio', 'created_at', 'verified_at']);
  const userSheet = ensureSheet('Users_Anggota', ['username', 'password_hash', 'nama', 'role', 'angkatan', 'email', 'status_akun', 'created_at']);

  // Buat akun admin default jika belum ada
  const rows = userSheet.getDataRange().getValues();
  if (rows.length <= 1) {
    userSheet.appendRow(['admin', hashPassword('annabah2025'), 'Admin Rayon An-Nabah', 'admin', '-', 'rayonannabah@gmail.com', 'Aktif', new Date().toISOString()]);
  }
}

function hashPassword(raw) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(raw));
  return bytes.map(b => ('0' + (b & 0xFF).toString(16)).slice(-2)).join('');
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    initDatabase();
    const action = (e && e.parameter && e.parameter.action) ? e.parameter.action : 'getAll';

    if (action === 'ping') {
      return jsonResponse({ ok: true, message: 'Apps Script PMII Rayon An-Nabah aktif!', spreadsheetUrl: getSS().getUrl() });
    }

    if (action === 'getAll') {
      return jsonResponse({
        ok: true,
        cms: readCmsMap(),
        berita: readTable('Berita_Literasi'),
        struktur: readTable('Struktur'),
        alumni: readTable('Alumni_Demisioner')
      });
    }

    if (action === 'getUsers') {
      const users = readTable('Users_Anggota').map(u => ({
        username: u.username,
        nama: u.nama,
        role: u.role,
        angkatan: u.angkatan,
        email: u.email,
        status_akun: u.status_akun,
        created_at: u.created_at
      }));
      return jsonResponse({ ok: true, users: users });
    }

    return jsonResponse({ ok: false, error: 'Unknown GET action: ' + action });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.toString() });
  }
}

function doPost(e) {
  try {
    initDatabase();
    const body = JSON.parse(e.postData.contents || '{}');
    const action = body.action;

    if (action === 'saveCms') {
      saveCmsMap(body.cms || {});
      return jsonResponse({ ok: true, message: 'Konten CMS berhasil disimpan ke Google Sheets.' });
    }

    if (action === 'saveBerita') {
      replaceTable('Berita_Literasi', ['id', 'judul', 'kategori', 'ringkasan', 'konten', 'gambar', 'penulis', 'tanggal', 'link_eksternal'], body.items || []);
      return jsonResponse({ ok: true, message: 'Berita & Portal Literasi tersimpan.' });
    }

    if (action === 'saveStruktur') {
      replaceTable('Struktur', ['id', 'tipe', 'nama', 'jabatan', 'foto', 'ig', 'fb', 'x', 'linkedin', 'urutan'], body.items || []);
      return jsonResponse({ ok: true, message: 'Struktur kepengurusan tersimpan.' });
    }

    if (action === 'seedAlumni') {
      const sheet = ensureSheet('Alumni_Demisioner', ['id', 'nama', 'angkatan', 'telepon', 'alamat', 'status', 'jurusan', 'foto', 'email_google', 'verifikasi', 'created_at', 'verified_at']);
      if (sheet.getLastRow() <= 1 && Array.isArray(body.items) && body.items.length > 0) {
        const rows = body.items.map(item => [
          item.id || Utilities.getUuid(),
          item.nama || '',
          String(item.angkatan || ''),
          item.telepon || '-',
          item.alamat || '-',
          item.status || 'Alumni',
          item.jurusan || item.prodi || '-',
          item.foto || '',
          item.email_google || '',
          item.verifikasi || 'Terverifikasi',
          new Date().toISOString(),
          new Date().toISOString()
        ]);
        sheet.getRange(2, 1, rows.length, 12).setValues(rows);
      }
      return jsonResponse({ ok: true, message: 'Seed alumni diproses.' });
    }

    if (action === 'registerAlumni') {
      const d = body.data || {};
      if (!d.email_google || !d.nama || !d.angkatan) {
        return jsonResponse({ ok: false, error: 'Email Google, Nama, dan Angkatan wajib diisi.' });
      }
      // Verifikasi token Google jika dikirim
      if (d.id_token) {
        const tokenCheck = verifyGoogleIdToken(d.id_token);
        if (!tokenCheck.ok) {
          return jsonResponse({ ok: false, error: 'Token Google tidak valid: ' + tokenCheck.error });
        }
        d.email_google = tokenCheck.email;
      }

      const sheet = ensureSheet('Alumni_Demisioner', ['id', 'nama', 'angkatan', 'telepon', 'alamat', 'status', 'jurusan', 'foto', 'email_google', 'verifikasi', 'created_at', 'verified_at']);
      const id = d.id || ('REG-' + Date.now());
      const now = new Date().toISOString();
      sheet.appendRow([
        id,
        d.nama,
        String(d.angkatan),
        d.telepon || '-',
        d.alamat || '-',
        d.status || 'Alumni',
        d.jurusan || d.prodi || '-',
        d.foto || '',
        d.email_google,
        'Menunggu Verifikasi',
        now,
        ''
      ]);

      // Kirim email konfirmasi pendaftaran ke email pendaftar
      sendRegistrationPendingEmail(d.email_google, d);
      return jsonResponse({ ok: true, id: id, message: 'Pendaftaran berhasil! Email informasi telah dikirim ke ' + d.email_google });
    }

    if (action === 'verifyAlumni') {
      const targetId = body.id;
      const decision = body.decision; // 'approve' | 'reject'
      const reason = body.reason || '';
      const sheet = ensureSheet('Alumni_Demisioner', ['id', 'nama', 'angkatan', 'telepon', 'alamat', 'status', 'jurusan', 'foto', 'email_google', 'verifikasi', 'created_at', 'verified_at']);
      const data = sheet.getDataRange().getValues();
      let foundRow = -1;
      let record = {};
      for (let i = 1; i < data.length; i++) {
        if (String(data[i][0]) === String(targetId)) {
          foundRow = i + 1;
          record = {
            id: data[i][0],
            nama: data[i][1],
            angkatan: data[i][2],
            telepon: data[i][3],
            alamat: data[i][4],
            status: data[i][5],
            jurusan: data[i][6],
            foto: data[i][7],
            email_google: data[i][8]
          };
          break;
        }
      }
      if (foundRow === -1) return jsonResponse({ ok: false, error: 'Data pendaftar tidak ditemukan.' });

      if (decision === 'approve') {
        sheet.getRange(foundRow, 10).setValue('Terverifikasi');
        sheet.getRange(foundRow, 12).setValue(new Date().toISOString());

        // Generate username & password
        const cleanName = String(record.nama).toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 10) || 'kader';
        const username = cleanName + String(record.angkatan).slice(-2) + Math.floor(100 + Math.random() * 900);
        const plainPassword = 'PMII-' + Math.random().toString(36).slice(-6).toUpperCase();

        const userSheet = ensureSheet('Users_Anggota', ['username', 'password_hash', 'nama', 'role', 'angkatan', 'email', 'status_akun', 'created_at']);
        userSheet.appendRow([
          username,
          hashPassword(plainPassword),
          record.nama,
          'anggota',
          String(record.angkatan),
          record.email_google,
          'Aktif',
          new Date().toISOString()
        ]);

        if (record.email_google) {
          sendApprovalCredentialsEmail(record.email_google, record, username, plainPassword);
        }
        return jsonResponse({ ok: true, username: username, password: plainPassword, message: 'Alumni diverifikasi & kredensial login dikirim ke email.' });
      } else {
        sheet.getRange(foundRow, 10).setValue('Ditolak');
        sheet.getRange(foundRow, 12).setValue(new Date().toISOString());
        if (record.email_google) {
          sendRejectionEmail(record.email_google, record, reason);
        }
        return jsonResponse({ ok: true, message: 'Pendaftaran ditolak & notifikasi dikirim.' });
      }
    }

    if (action === 'login') {
      const username = String(body.username || '').trim();
      const password = String(body.password || '');
      const userSheet = ensureSheet('Users_Anggota', ['username', 'password_hash', 'nama', 'role', 'angkatan', 'email', 'status_akun', 'created_at']);
      const rows = userSheet.getDataRange().getValues();
      const hashed = hashPassword(password);
      for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][0]).toLowerCase() === username.toLowerCase() && String(rows[i][1]) === hashed) {
          if (String(rows[i][6]) !== 'Aktif') {
            return jsonResponse({ ok: false, error: 'Akun Anda belum aktif atau dinonaktifkan.' });
          }
          return jsonResponse({
            ok: true,
            user: {
              username: rows[i][0],
              nama: rows[i][2],
              role: rows[i][3],
              angkatan: rows[i][4],
              email: rows[i][5]
            }
          });
        }
      }
      return jsonResponse({ ok: false, error: 'Username atau password salah.' });
    }

    if (action === 'saveAlumniDirect') {
      replaceTable('Alumni_Demisioner', ['id', 'nama', 'angkatan', 'telepon', 'alamat', 'status', 'jurusan', 'foto', 'email_google', 'verifikasi', 'ttl', 'jenjang', 'pekerjaan', 'bio', 'created_at', 'verified_at'], body.items || []);
      return jsonResponse({ ok: true, message: 'Database alumni diperbarui.' });
    }

    if (action === 'changePassword') {
      const targetUser = String(body.username || '').trim();
      const newPassword = String(body.new_password || '');
      if (!targetUser || newPassword.length < 4) {
        return jsonResponse({ ok: false, error: 'Username dan password baru (min. 4 karakter) wajib diisi.' });
      }
      const userSheet = ensureSheet('Users_Anggota', ['username', 'password_hash', 'nama', 'role', 'angkatan', 'email', 'status_akun', 'created_at']);
      const rows = userSheet.getDataRange().getValues();
      for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][0]).toLowerCase() === targetUser.toLowerCase()) {
          userSheet.getRange(i + 1, 2).setValue(hashPassword(newPassword));
          return jsonResponse({ ok: true, message: 'Password untuk ' + rows[i][0] + ' berhasil diubah di Google Sheets.' });
        }
      }
      return jsonResponse({ ok: false, error: 'Akun tidak ditemukan di Google Sheets.' });
    }

    if (action === 'createAccountAndSendEmail') {
      const u = body.user || {};
      if (!u.username || !u.password || !u.email) {
        return jsonResponse({ ok: false, error: 'Username, password, dan email wajib diisi.' });
      }
      const userSheet = ensureSheet('Users_Anggota', ['username', 'password_hash', 'nama', 'role', 'angkatan', 'email', 'status_akun', 'created_at']);
      userSheet.appendRow([
        u.username,
        hashPassword(u.password),
        u.nama || u.username,
        u.role || 'anggota',
        String(u.angkatan || '-'),
        u.email,
        u.status_akun || 'Aktif',
        new Date().toISOString()
      ]);
      sendApprovalCredentialsEmail(u.email, {
        nama: u.nama || u.username,
        status: u.status || 'Anggota',
        angkatan: u.angkatan || '-'
      }, u.username, u.password);
      return jsonResponse({ ok: true, message: 'Akun dibuat & kredensial login dikirim ke ' + u.email });
    }

    if (action === 'upsertUser') {
      const u = body.user || {};
      if (!u.username) return jsonResponse({ ok: false, error: 'Username wajib diisi.' });
      const userSheet = ensureSheet('Users_Anggota', ['username', 'password_hash', 'nama', 'role', 'angkatan', 'email', 'status_akun', 'created_at']);
      const rows = userSheet.getDataRange().getValues();
      for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][0]).toLowerCase() === String(u.username).toLowerCase()) {
          if (u.password) userSheet.getRange(i + 1, 2).setValue(hashPassword(u.password));
          userSheet.getRange(i + 1, 3).setValue(u.nama || rows[i][2]);
          userSheet.getRange(i + 1, 4).setValue(u.role || rows[i][3]);
          userSheet.getRange(i + 1, 5).setValue(String(u.angkatan || rows[i][4]));
          userSheet.getRange(i + 1, 6).setValue(u.email || rows[i][5]);
          userSheet.getRange(i + 1, 7).setValue(u.status_akun || rows[i][6]);
          return jsonResponse({ ok: true, message: 'Data akun diperbarui di Google Sheets.' });
        }
      }
      userSheet.appendRow([
        u.username,
        hashPassword(u.password || 'PMII2025'),
        u.nama || u.username,
        u.role || 'anggota',
        String(u.angkatan || '-'),
        u.email || '',
        u.status_akun || 'Aktif',
        new Date().toISOString()
      ]);
      return jsonResponse({ ok: true, message: 'Akun baru ditambahkan ke Google Sheets.' });
    }

    if (action === 'deleteUser') {
      const targetUser = String(body.username || '').trim();
      const userSheet = ensureSheet('Users_Anggota', ['username', 'password_hash', 'nama', 'role', 'angkatan', 'email', 'status_akun', 'created_at']);
      const rows = userSheet.getDataRange().getValues();
      for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][0]).toLowerCase() === targetUser.toLowerCase()) {
          userSheet.deleteRow(i + 1);
          return jsonResponse({ ok: true, message: 'Akun ' + targetUser + ' dihapus dari Google Sheets.' });
        }
      }
      return jsonResponse({ ok: false, error: 'Akun tidak ditemukan.' });
    }

    return jsonResponse({ ok: false, error: 'Unknown POST action: ' + action });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.toString() });
  }
}

/* ==================== HELPER SHEETS ==================== */

function readCmsMap() {
  const sheet = ensureSheet('CMS_Content', ['key', 'json_value', 'updated_at']);
  const rows = sheet.getDataRange().getValues();
  const out = {};
  for (let i = 1; i < rows.length; i++) {
    if (rows[i][0]) {
      try {
        out[rows[i][0]] = JSON.parse(rows[i][1]);
      } catch (e) {
        out[rows[i][0]] = rows[i][1];
      }
    }
  }
  return out;
}

function saveCmsMap(cmsObj) {
  const sheet = ensureSheet('CMS_Content', ['key', 'json_value', 'updated_at']);
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.getRange(2, 1, lastRow - 1, 3).clearContent();
  }
  const now = new Date().toISOString();
  const rows = Object.keys(cmsObj).map(k => [k, JSON.stringify(cmsObj[k]), now]);
  if (rows.length > 0) {
    sheet.getRange(2, 1, rows.length, 3).setValues(rows);
  }
}

function readTable(sheetName) {
  const ss = getSS();
  const sheet = ss.getSheetByName(sheetName);
  if (!sheet) return [];
  const data = sheet.getDataRange().getValues();
  if (data.length <= 1) return [];
  const headers = data[0];
  const list = [];
  for (let i = 1; i < data.length; i++) {
    const obj = {};
    let hasValue = false;
    for (let j = 0; j < headers.length; j++) {
      obj[headers[j]] = data[i][j];
      if (data[i][j] !== '' && data[i][j] !== null) hasValue = true;
    }
    if (hasValue) list.push(obj);
  }
  return list;
}

function replaceTable(sheetName, headers, items) {
  const sheet = ensureSheet(sheetName, headers);
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.getRange(2, 1, lastRow - 1, headers.length).clearContent();
  }
  if (!items || !items.length) return;
  const rows = items.map(item => headers.map(h => item[h] !== undefined ? item[h] : ''));
  sheet.getRange(2, 1, rows.length, headers.length).setValues(rows);
}

/* ==================== GOOGLE TOKEN & EMAIL ==================== */

function verifyGoogleIdToken(idToken) {
  try {
    const res = UrlFetchApp.fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(idToken), { muteHttpExceptions: true });
    const data = JSON.parse(res.getContentText());
    if (res.getResponseCode() !== 200 || !data.email) {
      return { ok: false, error: data.error_description || 'Invalid token' };
    }
    return { ok: true, email: data.email, name: data.name || '' };
  } catch (e) {
    return { ok: false, error: e.toString() };
  }
}

function sendRegistrationPendingEmail(toEmail, data) {
  const subject = '[PMII Rayon An-Nabah] Pendaftaran Pendataan Alumni/Demisioner Diterima';
  const htmlBody = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
      <div style="background:#003366;color:#FFD700;padding:20px;text-align:center;">
        <h2 style="margin:0;">PMII Rayon An-Nabah</h2>
        <p style="margin:4px 0 0;color:#ffffff;font-size:13px;">Komisariat ITS Mandala</p>
      </div>
      <div style="padding:24px;color:#1e293b;line-height:1.6;">
        <p>Assalamu'alaikum Wr. Wb. Sahabat/i <strong>${data.nama}</strong>,</p>
        <p>Terima kasih telah melakukan pendataan <strong>${data.status}</strong> melalui portal resmi PMII Rayon An-Nabah dengan akun Google Anda (<code>${toEmail}</code>).</p>
        <div style="background:#f1f5f9;padding:14px;border-radius:8px;margin:16px 0;">
          <strong>Ringkasan Data Anda:</strong><br>
          Nama: ${data.nama}<br>
          Angkatan: ${data.angkatan}<br>
          Status: ${data.status}<br>
          No. Telepon: ${data.telepon}<br>
          Alamat: ${data.alamat}
        </div>
        <p>Saat ini data Anda berstatus <strong style="color:#d97706;">Menunggu Verifikasi Admin</strong>. Setelah diverifikasi, Anda akan menerima email berisi <strong>Username & Password</strong> untuk login ke Portal Anggota.</p>
        <p style="margin-top:20px;">Wallahul Muwafiq Ila Aqwamith Thariq,<br><strong>Pengurus PMII Rayon An-Nabah</strong></p>
      </div>
    </div>
  `;
  MailApp.sendEmail({ to: toEmail, subject: subject, htmlBody: htmlBody });
}

function sendApprovalCredentialsEmail(toEmail, record, username, plainPassword) {
  const subject = '[PMII Rayon An-Nabah] Akun Anggota Telah Diverifikasi - Informasi Login';
  const htmlBody = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
      <div style="background:#003366;color:#FFD700;padding:20px;text-align:center;">
        <h2 style="margin:0;">Verifikasi Berhasil!</h2>
        <p style="margin:4px 0 0;color:#ffffff;font-size:13px;">PMII Rayon An-Nabah Komisariat ITS Mandala</p>
      </div>
      <div style="padding:24px;color:#1e293b;line-height:1.6;">
        <p>Assalamu'alaikum Wr. Wb. Sahabat/i <strong>${record.nama}</strong>,</p>
        <p>Data pendataan <strong>${record.status} (Angkatan ${record.angkatan})</strong> Anda telah <strong>DIVERIFIKASI</strong> oleh Admin dan resmi tercatat di Database Alumni & Demisioner.</p>
        <div style="background:#eef5ff;border:2px solid #003366;padding:16px;border-radius:10px;margin:18px 0;">
          <h3 style="margin:0 0 10px;color:#003366;">Informasi Autentikasi Login Anda</h3>
          <p style="margin:4px 0;"><strong>Username:</strong> <code>${username}</code></p>
          <p style="margin:4px 0;"><strong>Password:</strong> <code>${plainPassword}</code></p>
          <p style="margin:8px 0 0;font-size:12px;color:#475569;">Gunakan akun ini pada menu <strong>Login</strong> di website PMII Rayon An-Nabah.</p>
        </div>
        <p>Wallahul Muwafiq Ila Aqwamith Thariq,<br><strong>Admin CMS PMII Rayon An-Nabah</strong></p>
      </div>
    </div>
  `;
  MailApp.sendEmail({ to: toEmail, subject: subject, htmlBody: htmlBody });
}

function sendRejectionEmail(toEmail, record, reason) {
  const subject = '[PMII Rayon An-Nabah] Informasi Verifikasi Pendataan';
  const htmlBody = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
      <div style="background:#003366;color:#FFD700;padding:20px;text-align:center;">
        <h2 style="margin:0;">PMII Rayon An-Nabah</h2>
      </div>
      <div style="padding:24px;color:#1e293b;line-height:1.6;">
        <p>Assalamu'alaikum Wr. Wb. Sahabat/i <strong>${record.nama}</strong>,</p>
        <p>Mohon maaf, pengajuan pendataan Anda belum dapat diverifikasi oleh Admin.${reason ? '<br><strong>Catatan:</strong> ' + reason : ''}</p>
        <p>Silakan hubungi pengurus atau ajukan ulang pendataan dengan data yang valid.</p>
      </div>
    </div>
  `;
  MailApp.sendEmail({ to: toEmail, subject: subject, htmlBody: htmlBody });
}
