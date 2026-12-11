/**
 * ============================================================================
 * PMII RAYON AN-NABAH - UNIFIED SPA, CMS, ALUMNI & APPS SCRIPT CLIENT
 * ============================================================================
 */
(function () {
  'use strict';

  const STORAGE_KEYS = {
    CMS: 'pmii_annabah_cms_v1',
    BERITA: 'pmii_annabah_berita_v1',
    STRUKTUR: 'pmii_annabah_struktur_v1',
    ALUMNI: 'pmii_annabah_alumni_v1',
    USERS: 'pmii_annabah_users_v1',
    CONFIG: 'pmii_annabah_config_v1',
    SESSION: 'pmii_annabah_session_v1'
  };

  /* ==================== DEFAULT DATA (KONTEN ASLI WEBSITE) ==================== */
  const DEFAULT_CMS = {
    hero_subtitle: 'PERGERAKAN MAHASISWA ISLAM INDONESIA',
    hero_title: 'RAYON AN-NABAH KOMISARIAT ITS MANDALA',
    hero_btn: 'Kenali Kami Lebih Dekat',
    hero_desc: 'Bersama PMII Rayon An-Nabah, mari bergerak, berpikir, dan berkarya untuk Indonesia yang lebih baik.',
    hero_tag: '#BergerakBersama #RayonAnNabah',

    tujuan_pmii: '"Terbentuknya pribadi muslim Indonesia yang bertakwa kepada Allah SWT, berbudi luhur, berilmu, cakap, dan bertanggung jawab dalam mengamalkan ilmunya serta komitmen memperjuangkan cita-cita kemerdekaan Indonesia."',
    sejarah: `Pergerakan Mahasiswa Islam Indonesia (PMII) adalah organisasi kemahasiswaan yang didirikan pada tanggal 21 Syawal 1379 H atau bertepatan dengan 17 April 1960 M di Surabaya. Organisasi ini dibentuk oleh para aktivis mahasiswa Nahdlatul Ulama (NU) dari berbagai daerah yang melihat pentingnya membangun wadah perjuangan bagi mahasiswa untuk mengembangkan diri secara keilmuan, spiritual, dan sosial, dalam bingkai Ahlussunnah Wal Jamaah (Aswaja).\nPMII hadir tidak hanya sebagai organisasi kemahasiswaan biasa, tetapi juga sebagai medium pengkaderan yang menekankan pentingnya keseimbangan antara ilmu pengetahuan, nilai keislaman, dan komitmen kebangsaan. Melalui proses kaderisasi yang terstruktur, PMII bertujuan mencetak kader-kader yang mampu menjawab tantangan zaman, memiliki kepekaan sosial, serta berperan aktif dalam memperjuangkan nilai-nilai kejujuran, kebenaran, keadilan, dan juga kemanusiaan dalam ranah sosialnya.\nDi Kabupaten Jember, PMII hadir di berbagai kampus sebagai bagian dari gerakan kultural dan intelektual mahasiswa, termasuk di lingkungan Institut Teknologi dan Sains Mandala (ITS Mandala). PMII Komisariat ITS Mandala berdiri sebagai respons atas kebutuhan mahasiswa untuk memiliki ruang transformasi nilai dan gerakan yang progresif, serta menjadi tempat konsolidasi ide dan pengembangan kapasitas kepemimpinan mahasiswa.\nSejak berdirinya, PMII ITS Mandala telah mengalami berbagai dinamika yang memperkaya khazanah gerakan dan menjadi cerminan kematangan intelektual organisasi. Dalam perjalanannya, komisariat ini berhasil melahirkan dua rayon sebagai bentuk pemekaran struktural dalam rangka memperkuat kaderisasi yang lebih terarah dan sesuai dengan kebutuhan program studi di kampus.\nSalah satunya adalah Rayon An-Nabah, yang menjadi ruang pengkaderan bagi mahasiswa dari jurusan S1 Manajemen dan D3 Keuangan dan Perbankan. Rayon ini dirancang sebagai respons terhadap kebutuhan pendekatan pembinaan yang lebih kontekstual, mengingat karakteristik keilmuan dan latar belakang mahasiswa yang berbeda. Rayon An-Nabah menjadi wahana penguatan ideologis dan intelektual bagi kader di program studi tersebut, sekaligus menjadi ruang pengembangan nilai-nilai keaswajaan yang adaptif terhadap realitas sosial-ekonomi kontemporer.\nEksistensi PMII ITS Mandala dan unit-unit di bawahnya merupakan manifestasi nyata dari komitmen untuk terus menghadirkan gerakan mahasiswa Islam yang berpijak pada tradisi, namun bergerak progresif menjawab tantangan zaman. Dalam konteks ini, PMII ITS Mandala tidak hanya menjadi rumah ideologis, tetapi juga laboratorium kaderisasi dan kepemimpinan yang terus mencetak generasi intelektual muslim yang berkualitas, militan, dan berdaya saing global.`,

    visi: 'Upgrading Kualitas Anggota An-Nabah Agar Mampu Bersaing Secara Holistik',
    misi_1: 'Pengoptimalan Anggota PMII Rayon An-Nabah yang Berdaya',
    misi_2: 'Pembangun Iklim Gerakan Berbasis Kajian, Wacana dan Aksi',
    misi_list: [
      'Pengoptimalan Anggota PMII Rayon An-Nabah yang Berdaya',
      'Pembangun Iklim Gerakan Berbasis Kajian, Wacana dan Aksi'
    ],

    tri_moto_title: 'Tri Moto',
    tri_moto_desc: 'Dzikir, Pikir dan Amal Saleh',
    tri_khidmat_title: 'Tri Khidmat',
    tri_khidmat_desc: 'Taqwa, Intelektual, Profesional',
    tri_komitmen_title: 'Tri Komitmen',
    tri_komitmen_desc: 'Kebenaran, Kejujuran, Keadilan',

    prog_1_title: 'KADERISASI FORMAL',
    prog_1_desc: 'Kaderisasi formal adalah proses pelatihan dan pendidikan yang dirancang secara terstruktur dan terencana untuk mempersiapkan individu menjadi pemimpin atau anggota kunci dalam suatu organisasi.',
    prog_1_items: 'MAPABA',

    prog_2_title: 'KADERISASI NON FORMAL',
    prog_2_desc: 'Mengadakan kajian capter dan sekolah jurnalistik untuk menunjang akademis kader serta dapat mengasah kemampuan menulis, fotografi dan produksi konten media yang kritis dan informatif',
    prog_2_items: 'Kajian Chapter, Sekolah Jurnalistik',

    prog_3_title: 'DAPOER SENI',
    prog_3_desc: 'Wadah pengembangan minat dan bakat seni kader PMII melalui ekspresi budaya, musik, teater, serta pertunjukan seni yang membangun kesadaran sosial dan keindahan dalam gerakan, Serta dapan menunjang jiwa entrepreneur anggota yang notabenenya kita kampus ekonomi',
    prog_3_items: 'Tari, Puisi, Teater, Kewirausahaan',

    footer_title: 'PMII Rayon An-Nabah',
    footer_desc: 'Pergerakan Mahasiswa Islam Indonesia (PMII) Rayon An-Nabah Komisariat ITS Mandala',
    footer_alamat: 'Sekretariat PMII Rayon An Nabah, Jl. Sumatera, Gang Melati No. 77 RT: 1, RW: 4, Sumbersari',
    footer_telepon: '+6285236398673',
    footer_email: 'rayonannabah@gmail.com',
    footer_copyright: '© 2025 PMII Rayon An-Nabah - All Rights Reserved PMII'
  };

  const DEFAULT_BERITA = [
    {
      id: 'brt-1',
      judul: 'MAPABA PMII Rayon An-Nabah: Mencetak Kader Ulul Albab yang Progresif',
      kategori: 'Berita',
      ringkasan: 'Masa Penerimaan Anggota Baru (MAPABA) Rayon An-Nabah Komisariat ITS Mandala berlangsung khidmat dengan semangat penguatan ideologi Aswaja.',
      konten: 'Masa Penerimaan Anggota Baru (MAPABA) merupakan gerbang awal kaderisasi formal di PMII Rayon An-Nabah. Melalui kegiatan ini, mahasiswa baru S1 Manajemen dan D3 Keuangan Perbankan dibekali nilai dasar pergerakan, keaswajaan, serta komitmen kebangsaan agar mampu menjadi pribadi muslim Indonesia yang bertakwa, berilmu, dan cakap.',
      gambar: 'assets/img/MAPABA.jpg',
      penulis: 'Redaksi An-Nabah',
      tanggal: '2025-05-12',
      link_eksternal: 'https://esensipena.blogspot.com/search/label/Berita?m=1?&max-results=6'
    },
    {
      id: 'brt-2',
      judul: 'Sekolah Jurnalistik & Kajian Chapter: Membangun Tradisi Literasi Kader',
      kategori: 'Artikel',
      ringkasan: 'Bidang Kaderisasi dan Jurnalistik Rayon An-Nabah rutin menggelar ruang diskusi kritis dan pelatihan kepenulisan bagi seluruh anggota.',
      konten: 'Tradisi membaca, berdiskusi, dan menulis adalah napas gerakan mahasiswa PMII. Melalui Kajian Chapter dan Sekolah Jurnalistik, kader An-Nabah didorong untuk memproduksi gagasan yang kritis, tajam, dan informatif melalui portal Esensi Pena.',
      gambar: 'assets/img/JURNALISTIK.jpg',
      penulis: 'Lembaga Pers An-Nabah',
      tanggal: '2025-06-03',
      link_eksternal: 'https://esensipena.blogspot.com/search/label/Artikel?m=1?&max-results=6'
    },
    {
      id: 'brt-3',
      judul: 'Dapoer Seni & Ruang Ekspresi Budaya Mahasiswa Ekonomi',
      kategori: 'Sastra Budaya',
      ringkasan: 'Menggali potensi seni tari, puisi, teater, hingga kewirausahaan sebagai medium dakwah kultural dan kemandirian kader.',
      konten: 'Dapoer Seni hadir sebagai ruang kreatif bagi kader PMII Rayon An-Nabah untuk mengekspresikan nilai kemanusiaan melalui puisi, teater, musik, dan tari, sekaligus mengasah jiwa entrepreneur di lingkungan kampus ekonomi ITS Mandala.',
      gambar: 'assets/img/DAPOER SENI.jpg',
      penulis: 'Komunitas Dapoer Seni',
      tanggal: '2025-06-20',
      link_eksternal: 'https://esensipena.blogspot.com/search/label/Sastra%20dan%20Budaya?m=1?&max-results=6'
    },
    {
      id: 'brt-4',
      judul: 'Refleksi Ekonomi Kerakyatan & Tantangan Mahasiswa di Era Digital',
      kategori: 'Ekonomi',
      ringkasan: 'Opini kader tentang peran mahasiswa manajemen dan perbankan dalam mengawal ekonomi kerakyatan yang berkeadilan.',
      konten: 'Sebagai kader PMII yang berada di rumpun keilmuan ekonomi dan bisnis, mahasiswa Rayon An-Nabah memiliki tanggung jawab moral untuk menghadirkan analisis ekonomi yang berpihak kepada masyarakat kecil dan UMKM lokal.',
      gambar: 'assets/img/bg.jpg',
      penulis: 'Kajian Ekonomi An-Nabah',
      tanggal: '2025-07-01',
      link_eksternal: 'https://esensipena.blogspot.com/search/label/Ekonomi?m=1?&max-results=6'
    },
    {
      id: 'brt-5',
      judul: 'Menjaga Nalar Kritis di Tengah Arus Disrupsi Informasi',
      kategori: 'Opini',
      ringkasan: 'Catatan reflektif tentang pentingnya tabayyun intelektual dan verifikasi data dalam gerakan mahasiswa masa kini.',
      konten: 'Gerakan mahasiswa tidak boleh terjebak pada reaksi emosional sesaat. Berpikir metodologis, berdzikir dengan kesadaran spiritual, dan beramal saleh secara nyata adalah kunci menjaga marwah pergerakan.',
      gambar: 'assets/img/walpaper.jpg',
      penulis: 'Sahabat/i An-Nabah',
      tanggal: '2025-07-08',
      link_eksternal: 'https://esensipena.blogspot.com/search/label/Opini?m=1?&max-results=6'
    }
  ];

  const DEFAULT_STRUKTUR = [
    // Ketua Umum Terdahulu
    { id: 'ketum-1', tipe: 'ketum', nama: 'Sahabat Rusli', jabatan: 'Ketua Umum Periode 2020-2021', foto: 'assets/img/team1/2.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 1 },
    { id: 'ketum-2', tipe: 'ketum', nama: 'Sahabat Galih', jabatan: 'Ketua Umum Periode 2021-2022', foto: 'assets/img/team1/3.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 2 },
    { id: 'ketum-3', tipe: 'ketum', nama: 'Sahabat Fathor Rohman', jabatan: 'Ketua Umum Periode 2022-2023', foto: 'assets/img/team1/4.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 3 },
    { id: 'ketum-4', tipe: 'ketum', nama: 'Sahabat Azhari', jabatan: 'Ketua Umum Periode 2023-2024', foto: 'assets/img/team1/1.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 4 },
    { id: 'ketum-5', tipe: 'ketum', nama: 'Sahabat Yunus Anatama', jabatan: 'Ketua Umum Periode 2024-2025', foto: 'assets/img/team1/5.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 5 },

    // Pengurus Aktif
    { id: 'p-1', tipe: 'pengurus', nama: 'Sahabati Mutiara Anggraini', jabatan: 'Ketua Umum', foto: 'assets/img/team/Ketua.jpg', ig: 'https://www.instagram.com/tiatia_tii/', fb: '', x: '', linkedin: '', urutan: 1 },
    { id: 'p-2', tipe: 'pengurus', nama: 'Sahabat Zulfan Syafiqi', jabatan: 'Sekretaris Umum', foto: 'assets/img/team/zulfan.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 2 },
    { id: 'p-3', tipe: 'pengurus', nama: 'Sahabati Anisa Rahman', jabatan: 'Bendahara Umum', foto: 'assets/img/team/anisa.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 3 },
    { id: 'p-4', tipe: 'pengurus', nama: 'Sahabat Ahmad Lutfi', jabatan: 'Kabid. Kaderisasi', foto: 'assets/img/team/lutfi1.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 4 },
    { id: 'p-5', tipe: 'pengurus', nama: 'Sahabati Nanda Mufarrihah', jabatan: 'Sekbid. Kaderisasi', foto: 'assets/img/team/nanda.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 5 },
    { id: 'p-6', tipe: 'pengurus', nama: 'Sahabati Arinda Nur Safitri', jabatan: 'Anggota Kaderisasi', foto: 'assets/img/team/arinda.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 6 },
    { id: 'p-7', tipe: 'pengurus', nama: 'Sahabat M. Fahrul', jabatan: 'Anggota Kaderisasi', foto: 'assets/img/team/fahrul.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 7 },
    { id: 'p-8', tipe: 'pengurus', nama: 'Sahabat Krisna Danuarta', jabatan: 'Anggota Kaderisasi', foto: 'assets/img/team/krisna.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 8 },
    { id: 'p-9', tipe: 'pengurus', nama: 'Sahabati Shevia Ichi Syahbana', jabatan: 'Kabid. Gerakan', foto: 'assets/img/team/icii.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 9 },
    { id: 'p-10', tipe: 'pengurus', nama: 'Sahabat Ach. Hafid Maulana', jabatan: 'Sekbid. Gerakan', foto: 'assets/img/team/hafid.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 10 },
    { id: 'p-11', tipe: 'pengurus', nama: 'Sahabat Gabriel Widat Zain', jabatan: 'Anggota Gerakan', foto: 'assets/img/team/gafril.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 11 },
    { id: 'p-12', tipe: 'pengurus', nama: 'Sahabat M. Aqil Najih', jabatan: 'Anggota Gerakan', foto: 'assets/img/team/aqil.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 12 },
    { id: 'p-13', tipe: 'pengurus', nama: 'Sahabat Ainun Najib', jabatan: 'Anggota Gerakan', foto: 'assets/img/team/najib.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 13 },
    { id: 'p-14', tipe: 'pengurus', nama: 'Sahabat Abdul Kholik', jabatan: 'Kabid. Keagamaan', foto: 'assets/img/team/kholik.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 14 },
    { id: 'p-15', tipe: 'pengurus', nama: 'Sahabat Muzammil', jabatan: 'Sekbid. Keagamaan', foto: 'assets/img/team/muzammil.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 15 },
    { id: 'p-16', tipe: 'pengurus', nama: 'Sahabat Arif', jabatan: 'Anggota Keagamaan', foto: 'assets/img/team/arif.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 16 },
    { id: 'p-17', tipe: 'pengurus', nama: 'Sahabat Lukman', jabatan: 'Anggota Keagamaan', foto: 'assets/img/team/lukman.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 17 },
    { id: 'p-18', tipe: 'pengurus', nama: 'Sahabati Novel Ayudian Faza', jabatan: 'Kabid. Pemper', foto: 'assets/img/team/faza.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 18 },
    { id: 'p-19', tipe: 'pengurus', nama: 'Sahabati Isma Nur Fadilah', jabatan: 'Sekbid. Pemper', foto: 'assets/img/team/risma.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 19 },
    { id: 'p-20', tipe: 'pengurus', nama: 'Sahabati Miftah Aulia Sindi', jabatan: 'Anggota Pemper', foto: 'assets/img/team/sindi.jpg', ig: '', fb: '', x: '', linkedin: '', urutan: 20 }
  ];

  const DEFAULT_USERS = [
    { username: 'admin', password: 'annabah2025', nama: 'Admin Rayon An-Nabah', role: 'admin', angkatan: '-', email: 'rayonannabah@gmail.com', status_akun: 'Aktif' }
  ];

  /* ==================== STATE HELPERS ==================== */
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  const DEFAULT_GAS_URL = 'https://script.google.com/macros/s/AKfycbwI2asQKd2NWqcl4UMFfhx0fkX2owwUdy5u-x6djW8TkxEJYH_znmRGHI_OOivW_rel/exec';

  let savedConfig = loadJSON(STORAGE_KEYS.CONFIG, { gasUrl: DEFAULT_GAS_URL, googleClientId: '' });
  if (!savedConfig.gasUrl) savedConfig.gasUrl = DEFAULT_GAS_URL;

  function sanitizeAlumniRecord(item) {
    const rec = Object.assign({}, item);
    const validVerif = ['Terverifikasi', 'Menunggu Verifikasi', 'Ditolak'];
    if (!validVerif.includes(rec.verifikasi)) {
      rec.verifikasi = 'Terverifikasi';
    }
    if (rec.foto && validVerif.includes(rec.foto)) {
      rec.foto = '';
    }
    if (rec.email_google && !String(rec.email_google).includes('@')) {
      rec.email_google = '';
    }
    return rec;
  }

  function deduplicateAndSortAlumni(list) {
    const map = new Map();
    (list || []).forEach(rawItem => {
      if (!rawItem || !rawItem.nama) return;
      const item = sanitizeAlumniRecord(rawItem);
      const normNama = String(item.nama).trim().toLowerCase().replace(/\s+/g, ' ');
      const normAngkatan = String(item.angkatan || '').trim();
      const key = normNama + '|' + normAngkatan;
      if (map.has(key)) {
        const prev = map.get(key);
        const merged = Object.assign({}, prev);
        Object.keys(item).forEach(k => {
          if (item[k] !== undefined && item[k] !== null && item[k] !== '' && item[k] !== '-') {
            merged[k] = item[k];
          }
        });
        map.set(key, merged);
      } else {
        map.set(key, item);
      }
    });
    return Array.from(map.values()).sort((a, b) => {
      const angA = parseInt(a.angkatan, 10) || 9999;
      const angB = parseInt(b.angkatan, 10) || 9999;
      if (angA !== angB) return angA - angB;
      return String(a.nama || '').localeCompare(String(b.nama || ''), 'id');
    });
  }

  const seedList = Array.isArray(window.ALUMNI_SEED_DATA) ? window.ALUMNI_SEED_DATA : [];
  const storedAlumni = loadJSON(STORAGE_KEYS.ALUMNI, []);

  let state = {
    cms: Object.assign({}, DEFAULT_CMS, loadJSON(STORAGE_KEYS.CMS, {})),
    berita: loadJSON(STORAGE_KEYS.BERITA, DEFAULT_BERITA),
    struktur: loadJSON(STORAGE_KEYS.STRUKTUR, DEFAULT_STRUKTUR),
    alumni: deduplicateAndSortAlumni([...seedList, ...storedAlumni]),
    users: loadJSON(STORAGE_KEYS.USERS, DEFAULT_USERS),
    config: savedConfig,
    session: loadJSON(STORAGE_KEYS.SESSION, null),
    googleUser: null,
    currentView: 'home',
    beritaFilter: 'Semua',
    alumniPage: 1,
    alumniPerPage: 20
  };
  saveJSON(STORAGE_KEYS.ALUMNI, state.alumni);

  function syncAllAlumniViews() {
    state.alumni = deduplicateAndSortAlumni(state.alumni);
    saveJSON(STORAGE_KEYS.ALUMNI, state.alumni);
    renderAlumniTable();
    renderMemberDirectory();
    if (state.session && state.session.role === 'admin') {
      renderCmsAll();
    }
  }

  /* ==================== APPS SCRIPT SYNC ==================== */
  async function gasGet(action) {
    if (!state.config.gasUrl) return null;
    try {
      const url = state.config.gasUrl + (state.config.gasUrl.includes('?') ? '&' : '?') + 'action=' + encodeURIComponent(action);
      const res = await fetch(url);
      return await res.json();
    } catch (err) {
      console.warn('GAS GET error:', err);
      return null;
    }
  }

  async function gasPost(payload) {
    if (!state.config.gasUrl) return null;
    try {
      const res = await fetch(state.config.gasUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      return await res.json();
    } catch (err) {
      console.warn('GAS POST error:', err);
      return null;
    }
  }

  async function syncFromGas() {
    if (!state.config.gasUrl) return;
    const data = await gasGet('getAll');
    if (data && data.ok) {
      if (data.cms && Object.keys(data.cms).length) {
        state.cms = Object.assign({}, DEFAULT_CMS, data.cms);
        saveJSON(STORAGE_KEYS.CMS, state.cms);
      }
      if (Array.isArray(data.berita) && data.berita.length) {
        state.berita = data.berita;
        saveJSON(STORAGE_KEYS.BERITA, state.berita);
      }
      if (Array.isArray(data.struktur) && data.struktur.length) {
        state.struktur = data.struktur;
        saveJSON(STORAGE_KEYS.STRUKTUR, state.struktur);
      }
      if (Array.isArray(data.alumni) && data.alumni.length) {
        const seed = Array.isArray(window.ALUMNI_SEED_DATA) ? window.ALUMNI_SEED_DATA : [];
        state.alumni = deduplicateAndSortAlumni([...seed, ...state.alumni, ...data.alumni]);
        saveJSON(STORAGE_KEYS.ALUMNI, state.alumni);
      }
      renderAllPublic();
      if (state.session && state.session.role === 'admin') renderCmsAll();
    }
  }

  /* ==================== SPA NAVIGATION (URL TIDAK BERUBAH) ==================== */
  window.navigateTo = function (viewName, scrollTargetId, titleLabel) {
    // Jika user mencoba ke admin tapi bukan admin, arahkan ke login
    if (viewName === 'admin' && (!state.session || state.session.role !== 'admin')) {
      viewName = 'login';
    }

    state.currentView = viewName;
    document.querySelectorAll('.spa-view').forEach(el => {
      el.classList.toggle('active-view', el.getAttribute('data-view') === viewName);
    });

    // Update active state di navbar
    document.querySelectorAll('#navmenu a[data-nav]').forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('data-nav') === viewName && !scrollTargetId) {
        a.classList.add('active');
      } else if (scrollTargetId && a.getAttribute('data-scroll') === scrollTargetId) {
        a.classList.add('active');
      }
    });

    // Tutup mobile nav jika terbuka
    if (document.body.classList.contains('mobile-nav-active')) {
      document.body.classList.remove('mobile-nav-active');
      const toggle = document.querySelector('.mobile-nav-toggle');
      if (toggle) {
        toggle.classList.add('bi-list');
        toggle.classList.remove('bi-x');
      }
    }

    if (titleLabel) {
      document.title = titleLabel + ' | PMII Rayon An-Nabah';
    }

    if (scrollTargetId) {
      setTimeout(() => {
        const target = document.getElementById(scrollTargetId);
        if (target) {
          const offset = 72;
          const y = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (viewName === 'alumni') renderAlumniTable();
    if (viewName === 'admin') renderCmsAll();
    if (viewName === 'login') renderAuthView();

    // Pastikan URL tetap bersih tanpa hash
    if (window.location.hash) {
      try { history.replaceState(null, '', window.location.pathname + window.location.search); } catch (e) {}
    }
  };

  /* ==================== RENDER CMS CONTENT TO PUBLIC UI ==================== */
  function renderCmsBindings() {
    const c = state.cms;
    document.querySelectorAll('[data-cms]').forEach(el => {
      const key = el.getAttribute('data-cms');
      if (c[key] !== undefined) {
        if (key === 'sejarah') {
          el.innerHTML = String(c[key]).split('\n').filter(Boolean).map(p => `<p style="text-align:justify;">${escapeHtml(p)}</p>`).join('');
        } else {
          el.textContent = c[key];
        }
      }
    });

    // Render Misi dinamis
    const misiEl = document.getElementById('public-misi-list');
    if (misiEl) {
      const mList = getMisiArray();
      misiEl.innerHTML = mList.map((m, idx) => `<li class="${idx < mList.length - 1 ? 'mb-2' : ''}">${escapeHtml(m)}</li>`).join('');
    }

    // Render list items pola kaderisasi
    renderTagList('prog_1_list', c.prog_1_items, ['bi-person-fill']);
    renderTagList('prog_2_list', c.prog_2_items, ['bi-book-fill', 'bi-journal-text']);
    renderTagList('prog_3_list', c.prog_3_items, ['bi-music-note-beamed', 'bi-pencil-fill', 'bi-easel-fill', 'bi-briefcase-fill']);
  }

  function renderTagList(containerId, csv, icons) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const items = String(csv || '').split(',').map(s => s.trim()).filter(Boolean);
    el.innerHTML = items.map((item, idx) => {
      const icon = icons[idx] || 'bi-check-circle-fill';
      return `<div class="d-flex align-items-center gap-2 fw-bold text-primary-emphasis mb-1"><i class="bi ${icon} text-warning"></i><span>${escapeHtml(item)}</span></div>`;
    }).join('');
  }

  /* ==================== BERITA & PORTAL LITERASI ==================== */
  window.filterBerita = function (kategori) {
    state.beritaFilter = kategori;
    document.querySelectorAll('.literasi-filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-kat') === kategori);
    });
    renderBeritaGrid();
  };

  function renderBeritaGrid() {
    const grid = document.getElementById('berita-grid');
    if (!grid) return;
    const items = state.beritaFilter === 'Semua'
      ? state.berita
      : state.berita.filter(b => String(b.kategori).toLowerCase() === state.beritaFilter.toLowerCase());

    if (!items.length) {
      grid.innerHTML = `<div class="col-12 text-center py-5 text-muted"><i class="bi bi-journal-x fs-1 d-block mb-2"></i>Belum ada tulisan pada kategori ini.</div>`;
      return;
    }

    grid.innerHTML = items.map(item => `
      <div class="col-lg-4 col-md-6">
        <article class="news-card">
          <div class="news-card-img-wrap">
            <img src="${escapeAttr(item.gambar || 'assets/img/walpaper.jpg')}" alt="${escapeAttr(item.judul)}" onerror="this.src='assets/img/walpaper.jpg'">
            <span class="news-category-badge">${escapeHtml(item.kategori)}</span>
          </div>
          <div class="news-card-body">
            <div class="small text-muted mb-2 d-flex justify-content-between">
              <span><i class="bi bi-person-circle me-1"></i>${escapeHtml(item.penulis || 'Redaksi')}</span>
              <span><i class="bi bi-calendar3 me-1"></i>${escapeHtml(item.tanggal || '')}</span>
            </div>
            <h4 class="news-card-title">${escapeHtml(item.judul)}</h4>
            <p class="text-secondary small flex-grow-1">${escapeHtml(item.ringkasan)}</p>
            <div class="d-flex gap-2 mt-3 pt-2 border-top">
              <button type="button" class="btn btn-sm btn-primary rounded-pill px-3" style="background:#003366;border:none;" onclick="openArticleModal('${escapeAttr(item.id)}')">
                <i class="bi bi-book-half me-1"></i>Baca Selengkapnya
              </button>
              ${item.link_eksternal ? `<a href="${escapeAttr(item.link_eksternal)}" target="_blank" rel="noopener" class="btn btn-sm btn-outline-secondary rounded-pill px-3"><i class="bi bi-box-arrow-up-right"></i> Blog</a>` : ''}
            </div>
          </div>
        </article>
      </div>
    `).join('');
  }

  window.openArticleModal = function (id) {
    const item = state.berita.find(b => String(b.id) === String(id));
    if (!item) return;
    document.getElementById('articleModalTitle').textContent = item.judul;
    document.getElementById('articleModalMeta').innerHTML = `<span class="badge bg-warning text-dark me-2">${escapeHtml(item.kategori)}</span> Oleh <strong>${escapeHtml(item.penulis || 'Redaksi')}</strong> &bull; ${escapeHtml(item.tanggal || '')}`;
    document.getElementById('articleModalImg').src = item.gambar || 'assets/img/walpaper.jpg';
    document.getElementById('articleModalBody').innerHTML = String(item.konten || item.ringkasan).split('\n').map(p => `<p>${escapeHtml(p)}</p>`).join('');
    const ext = document.getElementById('articleModalExtLink');
    if (item.link_eksternal) {
      ext.href = item.link_eksternal;
      ext.style.display = 'inline-flex';
    } else {
      ext.style.display = 'none';
    }
    const modal = new bootstrap.Modal(document.getElementById('articleModal'));
    modal.show();
  };

  /* ==================== STRUKTUR KEPENGURUSAN ==================== */
  function extractStartYear(jabatan) {
    const match = String(jabatan || '').match(/(20\d{2}|19\d{2})/);
    return match ? parseInt(match[1], 10) : 9999;
  }

  function renderStruktur() {
    const ketumGrid = document.getElementById('ketum-grid');
    const pengurusGrid = document.getElementById('pengurus-grid');
    if (!ketumGrid || !pengurusGrid) return;

    const ketums = state.struktur
      .filter(s => s.tipe === 'ketum')
      .sort((a, b) => {
        const yA = extractStartYear(a.jabatan);
        const yB = extractStartYear(b.jabatan);
        if (yA !== yB) return yA - yB;
        return Number(a.urutan || 999) - Number(b.urutan || 999);
      });

    const penguruses = state.struktur
      .filter(s => s.tipe !== 'ketum')
      .sort((a, b) => Number(a.urutan || 999) - Number(b.urutan || 999));

    const cardTpl = (m) => `
      <div class="col-lg-3 col-md-6">
        <div class="member">
          <div class="pic"><img src="${escapeAttr(m.foto || 'assets/img/logo.png')}" class="img-fluid" alt="${escapeAttr(m.nama)}" onerror="this.src='assets/img/logo.png'"></div>
          <div class="member-info">
            <h4>${escapeHtml(m.nama)}</h4>
            <span>${escapeHtml(m.jabatan)}</span>
            <div class="social">
              ${m.x ? `<a href="${escapeAttr(m.x)}" target="_blank"><i class="bi bi-twitter-x"></i></a>` : `<a><i class="bi bi-twitter-x"></i></a>`}
              ${m.fb ? `<a href="${escapeAttr(m.fb)}" target="_blank"><i class="bi bi-facebook"></i></a>` : `<a><i class="bi bi-facebook"></i></a>`}
              ${m.ig ? `<a href="${escapeAttr(m.ig)}" target="_blank"><i class="bi bi-instagram"></i></a>` : `<a><i class="bi bi-instagram"></i></a>`}
              ${m.linkedin ? `<a href="${escapeAttr(m.linkedin)}" target="_blank"><i class="bi bi-linkedin"></i></a>` : `<a><i class="bi bi-linkedin"></i></a>`}
            </div>
          </div>
        </div>
      </div>`;

    ketumGrid.innerHTML = ketums.map(cardTpl).join('');
    pengurusGrid.innerHTML = penguruses.map(cardTpl).join('');
  }

  /* ==================== DATABASE ALUMNI & PENDATAAN ==================== */
  function getFilteredAlumni() {
    const q = (document.getElementById('alumniSearch')?.value || '').toLowerCase().trim();
    const angkatan = document.getElementById('alumniFilterAngkatan')?.value || '';
    const status = document.getElementById('alumniFilterStatus')?.value || '';

    return deduplicateAndSortAlumni(state.alumni).filter(a => {
      if (a.verifikasi && a.verifikasi !== 'Terverifikasi') return false;
      if (angkatan && String(a.angkatan) !== angkatan) return false;
      if (status && String(a.status) !== status) return false;
      if (q) {
        const hay = `${a.nama} ${a.angkatan} ${a.telepon} ${a.alamat} ${a.jurusan || a.prodi || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  window.renderAlumniTable = function () {
    const tbody = document.getElementById('alumni-table-body');
    const infoEl = document.getElementById('alumni-count-info');
    const pagEl = document.getElementById('alumni-pagination');
    if (!tbody) return;

    // Populate angkatan filter options
    const angSelect = document.getElementById('alumniFilterAngkatan');
    if (angSelect && angSelect.options.length <= 1) {
      const years = [...new Set(state.alumni.map(a => String(a.angkatan)).filter(Boolean))].sort();
      years.forEach(y => {
        const opt = document.createElement('option');
        opt.value = y;
        opt.textContent = 'Angkatan ' + y;
        angSelect.appendChild(opt);
      });
    }

    const filtered = getFilteredAlumni();
    const totalPages = Math.max(1, Math.ceil(filtered.length / state.alumniPerPage));
    if (state.alumniPage > totalPages) state.alumniPage = totalPages;

    const start = (state.alumniPage - 1) * state.alumniPerPage;
    const pageItems = filtered.slice(start, start + state.alumniPerPage);

    if (!pageItems.length) {
      tbody.innerHTML = `<tr><td colspan="7" class="text-center py-4 text-muted">Data tidak ditemukan.</td></tr>`;
    } else {
      tbody.innerHTML = pageItems.map((a, idx) => `
        <tr>
          <td class="fw-bold text-center">${start + idx + 1}</td>
          <td class="text-center">
            <img src="${escapeAttr(a.foto || 'assets/img/logo.png')}" width="40" height="40" class="rounded-circle object-fit-cover border" alt="${escapeAttr(a.nama)}" onerror="this.src='assets/img/logo.png'">
          </td>
          <td>
            <div class="fw-semibold text-dark">${escapeHtml(a.nama)}</div>
            <span class="badge ${a.status === 'Demisioner' ? 'bg-warning text-dark' : (a.status === 'Anggota' ? 'bg-info text-dark' : 'bg-primary')} bg-opacity-75" style="font-size:0.7rem;">${escapeHtml(a.status || 'Alumni')}</span>
          </td>
          <td><span class="small fw-semibold text-primary-emphasis">${escapeHtml(a.jurusan || a.prodi || '-')}</span></td>
          <td class="text-center"><span class="badge rounded-pill" style="background:#003366;color:#FFD700;">${escapeHtml(a.angkatan)}</span></td>
          <td>${escapeHtml(a.telepon || '-')}</td>
          <td>${escapeHtml(a.alamat || '-')}</td>
        </tr>
      `).join('');
    }

    if (infoEl) {
      infoEl.textContent = `Menampilkan ${pageItems.length} dari ${filtered.length} data terverifikasi`;
    }

    if (pagEl) {
      let html = '';
      for (let p = 1; p <= totalPages; p++) {
        if (totalPages > 8 && p > 2 && p < totalPages - 1 && Math.abs(p - state.alumniPage) > 1) {
          if (p === 3 || p === totalPages - 2) html += `<li class="page-item disabled"><span class="page-link">...</span></li>`;
          continue;
        }
        html += `<li class="page-item ${p === state.alumniPage ? 'active' : ''}">
          <button class="page-link" onclick="goAlumniPage(${p})">${p}</button>
        </li>`;
      }
      pagEl.innerHTML = html;
    }
  };

  window.goAlumniPage = function (p) {
    state.alumniPage = p;
    renderAlumniTable();
  };

  /* ==================== GOOGLE SIGN-IN GATE PENDATAAN ==================== */
  window.initGoogleSignIn = function () {
    const clientId = state.config.googleClientId;
    const container = document.getElementById('google-signin-btn-container');
    if (!container) return;

    if (clientId && window.google && google.accounts && google.accounts.id) {
      google.accounts.id.initialize({
        client_id: clientId,
        callback: handleGoogleCredentialResponse
      });
      container.innerHTML = '';
      google.accounts.id.renderButton(container, { theme: 'outline', size: 'large', text: 'signin_with', shape: 'pill' });
    } else {
      container.innerHTML = `
        <button type="button" class="btn btn-light border shadow-sm rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2 fw-semibold" onclick="openGoogleEmailGateModal()">
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" width="20" height="20" alt="Google">
          Daftar / Masuk dengan Google
        </button>
        <div class="small text-muted mt-2">Email Google Anda akan digunakan untuk verifikasi & menerima username/password login.</div>
      `;
    }
  };

  function handleGoogleCredentialResponse(response) {
    try {
      const payload = JSON.parse(atob(response.credential.split('.')[1]));
      setAuthenticatedGoogleUser({
        email: payload.email,
        name: payload.name,
        picture: payload.picture,
        id_token: response.credential
      });
    } catch (e) {
      showToast('Gagal membaca akun Google.', 'danger');
    }
  }

  window.openGoogleEmailGateModal = function () {
    const modal = new bootstrap.Modal(document.getElementById('googleFallbackModal'));
    modal.show();
  };

  window.confirmGoogleFallback = function (e) {
    e.preventDefault();
    const email = document.getElementById('fallbackGoogleEmail').value.trim();
    const name = document.getElementById('fallbackGoogleName').value.trim();
    if (!email || !email.includes('@')) {
      showToast('Masukkan alamat email Google yang valid.', 'warning');
      return;
    }
    setAuthenticatedGoogleUser({ email: email, name: name || email.split('@')[0], picture: '', id_token: '' });
    bootstrap.Modal.getInstance(document.getElementById('googleFallbackModal')).hide();
  };

  function setAuthenticatedGoogleUser(gUser) {
    state.googleUser = gUser;
    document.getElementById('google-gate-locked').style.display = 'none';
    document.getElementById('pendataan-form-unlocked').style.display = 'block';
    document.getElementById('gUserEmailBadge').textContent = gUser.email;
    document.getElementById('regEmailGoogle').value = gUser.email;
    if (gUser.name && !document.getElementById('regNama').value) {
      document.getElementById('regNama').value = gUser.name;
    }
    showToast('Akun Google terhubung: ' + gUser.email, 'success');
  }

  window.logoutGoogleGate = function () {
    state.googleUser = null;
    document.getElementById('google-gate-locked').style.display = 'block';
    document.getElementById('pendataan-form-unlocked').style.display = 'none';
  };

  window.submitPendataanAlumni = async function (e) {
    e.preventDefault();
    if (!state.googleUser) {
      showToast('Silakan masuk dengan Google terlebih dahulu.', 'warning');
      return;
    }
    const nama = document.getElementById('regNama').value.trim();
    const angkatan = document.getElementById('regAngkatan').value.trim();
    const status = document.getElementById('regStatus').value;
    const telepon = document.getElementById('regTelepon').value.trim();
    const jurusan = (document.getElementById('regProdi')?.value || '').trim();
    const foto = (document.getElementById('regFoto')?.value || '').trim();
    const alamat = document.getElementById('regAlamat').value.trim();
    const email_google = state.googleUser.email;

    const newRec = {
      id: 'REG-' + Date.now(),
      nama,
      angkatan,
      telepon,
      jurusan,
      foto,
      alamat,
      status,
      email_google,
      verifikasi: 'Menunggu Verifikasi',
      created_at: new Date().toISOString()
    };

    const btn = document.getElementById('btnSubmitPendataan');
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Mengirim...';

    let gasMsg = '';
    if (state.config.gasUrl) {
      const res = await gasPost({
        action: 'registerAlumni',
        data: Object.assign({}, newRec, { id_token: state.googleUser.id_token || '' })
      });
      if (res && res.ok) gasMsg = res.message;
    }

    state.alumni.unshift(newRec);
    saveJSON(STORAGE_KEYS.ALUMNI, state.alumni);

    btn.disabled = false;
    btn.innerHTML = '<i class="bi bi-send-check me-2"></i>Kirim Pendataan';
    document.getElementById('pendataan-form-unlocked').reset();
    document.getElementById('regEmailGoogle').value = email_google;

    const infoBox = document.getElementById('pendataan-success-info');
    infoBox.classList.remove('d-none');
    infoBox.innerHTML = `
      <h6 class="fw-bold mb-1"><i class="bi bi-envelope-check-fill me-2"></i>Pendaftaran Terkirim & Menunggu Verifikasi Admin</h6>
      <p class="mb-1 small">Data atas nama <strong>${escapeHtml(nama)}</strong> (${escapeHtml(status)} Angkatan ${escapeHtml(angkatan)}) telah dicatat.</p>
      <p class="mb-0 small">Informasi autentikasi & status verifikasi dikirimkan ke email: <strong>${escapeHtml(email_google)}</strong>. ${gasMsg ? escapeHtml(gasMsg) : '(Pastikan URL Google Apps Script sudah terhubung di Admin CMS untuk pengiriman email otomatis)'}</p>
    `;
    showToast('Pendataan berhasil dikirim! Menunggu verifikasi admin.', 'success');
  };

  /* ==================== AUTHENTICATION (LOGIN ADMIN & ANGGOTA) ==================== */
  function renderAuthView() {
    const loginBox = document.getElementById('login-form-box');
    const memberBox = document.getElementById('member-portal-box');
    const navLoginBtn = document.getElementById('navLoginBtn');

    if (state.session) {
      if (navLoginBtn) {
        navLoginBtn.innerHTML = state.session.role === 'admin'
          ? '<i class="bi bi-speedometer2"></i> Admin CMS'
          : `<i class="bi bi-person-check-fill"></i> ${escapeHtml(state.session.nama.split(' ')[0])}`;
      }
      if (loginBox) loginBox.classList.add('d-none');
      if (memberBox) {
        memberBox.classList.remove('d-none');
        document.getElementById('portalUserName').textContent = state.session.nama;
        document.getElementById('portalUserRole').textContent = state.session.role === 'admin' ? 'Administrator CMS' : 'Anggota / Alumni Terverifikasi';
        document.getElementById('portalUserUsername').textContent = state.session.username;
        document.getElementById('portalUserAngkatan').textContent = state.session.angkatan || '-';
        document.getElementById('portalUserEmail').textContent = state.session.email || '-';
        document.getElementById('btnOpenAdminFromPortal').classList.toggle('d-none', state.session.role !== 'admin');
        populateMemberProfileForm();
      }
    } else {
      if (navLoginBtn) navLoginBtn.innerHTML = '<i class="bi bi-box-arrow-in-right"></i> Login';
      if (loginBox) loginBox.classList.remove('d-none');
      if (memberBox) memberBox.classList.add('d-none');
    }
  }

  function findSessionMemberRecord() {
    if (!state.session) return null;
    const sEmail = (state.session.email || '').toLowerCase().trim();
    const sNama = (state.session.nama || '').toLowerCase().trim();
    return state.alumni.find(a =>
      (sEmail && a.email_google && a.email_google.toLowerCase().trim() === sEmail) ||
      (sNama && a.nama && a.nama.toLowerCase().trim() === sNama)
    ) || state.alumni.find(a =>
      sNama && a.nama && a.nama.toLowerCase().includes(sNama)
    ) || null;
  }

  function populateMemberProfileForm() {
    if (!state.session) return;
    const rec = findSessionMemberRecord() || {};
    const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ''; };
    setVal('profNama', rec.nama || state.session.nama || '');
    setVal('profAngkatan', rec.angkatan || (state.session.angkatan !== '-' ? state.session.angkatan : ''));
    setVal('profStatus', rec.status || 'Anggota');
    setVal('profTelepon', rec.telepon && rec.telepon !== '-' ? rec.telepon : '');
    setVal('profTtl', rec.ttl || '');
    setVal('profEmail', rec.email_google || state.session.email || '');
    setVal('profJurusan', rec.jurusan || rec.prodi || '');
    setVal('profJenjang', rec.jenjang || '');
    setVal('profPekerjaan', rec.pekerjaan || '');
    setVal('profFoto', rec.foto || '');
    const pPrev = document.getElementById('profFotoPreview');
    if (pPrev) pPrev.src = rec.foto || 'assets/img/logo.png';
    setVal('profAlamat', rec.alamat && rec.alamat !== '-' ? rec.alamat : '');
    setVal('profBio', rec.bio || '');
  }

  window.saveMemberProfile = async function (e) {
    e.preventDefault();
    if (!state.session) return;
    const getVal = (id) => (document.getElementById(id)?.value || '').trim();

    const updated = {
      nama: getVal('profNama') || state.session.nama,
      angkatan: getVal('profAngkatan') || state.session.angkatan || '-',
      status: getVal('profStatus') || 'Anggota',
      telepon: getVal('profTelepon') || '-',
      ttl: getVal('profTtl'),
      email_google: getVal('profEmail') || state.session.email || '',
      jurusan: getVal('profJurusan'),
      jenjang: getVal('profJenjang'),
      pekerjaan: getVal('profPekerjaan'),
      foto: getVal('profFoto'),
      alamat: getVal('profAlamat') || '-',
      bio: getVal('profBio')
    };

    const existing = findSessionMemberRecord();
    if (existing) {
      Object.assign(existing, updated);
    } else {
      state.alumni.unshift(Object.assign({
        id: 'MEM-' + Date.now(),
        verifikasi: 'Terverifikasi',
        created_at: new Date().toISOString()
      }, updated));
    }

    state.session.nama = updated.nama;
    state.session.angkatan = updated.angkatan;
    state.session.email = updated.email_google;
    saveJSON(STORAGE_KEYS.SESSION, state.session);
    saveJSON(STORAGE_KEYS.ALUMNI, state.alumni);

    document.getElementById('portalUserName').textContent = state.session.nama;
    document.getElementById('portalUserAngkatan').textContent = state.session.angkatan || '-';
    document.getElementById('portalUserEmail').textContent = state.session.email || '-';

    syncAllAlumniViews();
    if (state.config.gasUrl) {
      await gasPost({ action: 'saveAlumniDirect', items: state.alumni });
    }
    showToast('Profil diri Anda berhasil disimpan & disinkronkan!', 'success');
  };

  window.renderMemberDirectory = function () {
    const tbody = document.getElementById('member-dir-tbody');
    const countEl = document.getElementById('memDirCount');
    if (!tbody) return;

    const q = (document.getElementById('memDirSearch')?.value || '').toLowerCase().trim();
    const st = document.getElementById('memDirFilterStatus')?.value || '';

    const list = deduplicateAndSortAlumni(state.alumni).filter(a => {
      if (a.verifikasi && a.verifikasi !== 'Terverifikasi') return false;
      if (st && String(a.status) !== st) return false;
      if (q) {
        const hay = `${a.nama} ${a.angkatan} ${a.telepon} ${a.alamat} ${a.jurusan || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (countEl) countEl.textContent = `Menampilkan ${list.length} data terverifikasi`;

    if (!list.length) {
      tbody.innerHTML = `<tr><td colspan="8" class="text-center py-4 text-muted">Data tidak ditemukan.</td></tr>`;
      return;
    }

    tbody.innerHTML = list.map((a, idx) => `
      <tr>
        <td class="text-center fw-bold">${idx + 1}</td>
        <td class="text-center">
          <img src="${escapeAttr(a.foto || 'assets/img/logo.png')}" width="36" height="36" class="rounded-circle object-fit-cover border" alt="${escapeAttr(a.nama)}" onerror="this.src='assets/img/logo.png'">
        </td>
        <td class="fw-semibold">${escapeHtml(a.nama)}</td>
        <td class="small">${escapeHtml(a.jurusan || a.prodi || '-')}</td>
        <td class="text-center"><span class="badge rounded-pill" style="background:#003366;color:#FFD700;">${escapeHtml(a.angkatan)}</span></td>
        <td><span class="badge ${a.status === 'Demisioner' ? 'bg-warning text-dark' : (a.status === 'Anggota' ? 'bg-info text-dark' : 'bg-primary')}">${escapeHtml(a.status || 'Alumni')}</span></td>
        <td>${escapeHtml(a.telepon || '-')}</td>
        <td class="small">${escapeHtml(a.alamat || '-')}</td>
      </tr>
    `).join('');
  };

  window.renderMemberStruktur = function () {
    const kGrid = document.getElementById('member-ketum-grid');
    const pGrid = document.getElementById('member-pengurus-grid');
    if (!kGrid || !pGrid) return;

    const ketums = state.struktur
      .filter(s => s.tipe === 'ketum')
      .sort((a, b) => extractStartYear(a.jabatan) - extractStartYear(b.jabatan));
    const penguruses = state.struktur
      .filter(s => s.tipe !== 'ketum')
      .sort((a, b) => Number(a.urutan || 999) - Number(b.urutan || 999));

    const tpl = (m) => `
      <div class="col-lg-3 col-md-4 col-sm-6">
        <div class="member">
          <div class="pic"><img src="${escapeAttr(m.foto || 'assets/img/logo.png')}" class="img-fluid" alt="${escapeAttr(m.nama)}" onerror="this.src='assets/img/logo.png'"></div>
          <div class="member-info">
            <h4>${escapeHtml(m.nama)}</h4>
            <span>${escapeHtml(m.jabatan)}</span>
          </div>
        </div>
      </div>`;

    kGrid.innerHTML = ketums.map(tpl).join('');
    pGrid.innerHTML = penguruses.map(tpl).join('');
  };

  window.handleLogin = async function (e) {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;

    // 1. Cek ke Apps Script jika terhubung
    if (state.config.gasUrl) {
      const res = await gasPost({ action: 'login', username, password });
      if (res && res.ok && res.user) {
        state.session = res.user;
        saveJSON(STORAGE_KEYS.SESSION, state.session);
        renderAuthView();
        showToast('Selamat datang, ' + res.user.nama, 'success');
        if (res.user.role === 'admin') navigateTo('admin', null, 'Admin CMS');
        return;
      }
    }

    // 2. Fallback lokal
    const found = state.users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password === password);
    if (!found) {
      showToast('Username atau password salah.', 'danger');
      return;
    }
    if (found.status_akun === 'Nonaktif') {
      showToast('Akun Anda sedang dinonaktifkan oleh Admin.', 'danger');
      return;
    }
    state.session = {
      username: found.username,
      nama: found.nama,
      role: found.role,
      angkatan: found.angkatan,
      email: found.email
    };
    saveJSON(STORAGE_KEYS.SESSION, state.session);
    renderAuthView();
    showToast('Login berhasil! Selamat datang, ' + found.nama, 'success');
    if (found.role === 'admin') navigateTo('admin', null, 'Admin CMS');
  };

  window.handleLogout = function () {
    state.session = null;
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    renderAuthView();
    navigateTo('home', null, 'Beranda');
    showToast('Anda telah keluar.', 'info');
  };

  window.openOwnPasswordModal = function () {
    if (!state.session) return;
    openChangePasswordModal(state.session.username, state.session.nama, state.session.role);
  };

  window.handleNavLoginClick = function () {
    if (state.session && state.session.role === 'admin') {
      navigateTo('admin', null, 'Admin CMS');
    } else {
      navigateTo('login', null, 'Login');
    }
  };

  /* ==================== ADMIN CMS ==================== */
  window.switchCmsTab = function (tabId) {
    document.querySelectorAll('.cms-tab-pane').forEach(p => p.classList.add('d-none'));
    document.getElementById(tabId)?.classList.remove('d-none');
    document.querySelectorAll('.cms-nav-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-tab') === tabId);
    });
  };

  function getMisiArray() {
    if (Array.isArray(state.cms.misi_list) && state.cms.misi_list.length) {
      return state.cms.misi_list;
    }
    return [state.cms.misi_1, state.cms.misi_2].filter(Boolean);
  }

  function renderCmsMisiEditor() {
    const box = document.getElementById('cms-misi-list');
    if (!box) return;
    const list = getMisiArray();
    box.innerHTML = list.map((m, idx) => `
      <div class="input-group">
        <span class="input-group-text bg-white fw-bold text-primary">Misi ${idx + 1}</span>
        <input type="text" class="form-control cms-misi-input" value="${escapeAttr(m)}" required placeholder="Tulis poin misi...">
        ${list.length > 1 ? `<button type="button" class="btn btn-outline-danger" title="Hapus Misi" onclick="removeMisiInput(${idx})"><i class="bi bi-trash"></i></button>` : ''}
      </div>
    `).join('');
  }

  window.addMisiInput = function () {
    const current = Array.from(document.querySelectorAll('.cms-misi-input')).map(el => el.value);
    current.push('');
    state.cms.misi_list = current;
    renderCmsMisiEditor();
    const inputs = document.querySelectorAll('.cms-misi-input');
    if (inputs.length) inputs[inputs.length - 1].focus();
  };

  window.removeMisiInput = function (idx) {
    const current = Array.from(document.querySelectorAll('.cms-misi-input')).map(el => el.value);
    if (current.length <= 1) return;
    current.splice(idx, 1);
    state.cms.misi_list = current;
    renderCmsMisiEditor();
  };

  function renderCmsAll() {
    // 1. Isi form CMS konten
    Object.keys(DEFAULT_CMS).forEach(k => {
      if (k === 'misi_list') return;
      const input = document.getElementById('cms_' + k);
      if (input) input.value = state.cms[k] || '';
    });
    renderCmsMisiEditor();

    // 2. Config GAS & Google Client ID
    const gasEl = document.getElementById('cfgGasUrl');
    const cidEl = document.getElementById('cfgGoogleClientId');
    if (gasEl) gasEl.value = state.config.gasUrl || '';
    if (cidEl) cidEl.value = state.config.googleClientId || '';

    // 3. Render daftar Berita di CMS
    const bList = document.getElementById('cms-berita-list');
    if (bList) {
      bList.innerHTML = state.berita.map(b => `
        <div class="d-flex justify-content-between align-items-center p-3 border rounded-3 mb-2 bg-light">
          <div>
            <span class="badge bg-primary me-2">${escapeHtml(b.kategori)}</span>
            <strong>${escapeHtml(b.judul)}</strong>
            <div class="small text-muted">${escapeHtml(b.tanggal)} &bull; ${escapeHtml(b.penulis)}</div>
          </div>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteBerita('${escapeAttr(b.id)}')"><i class="bi bi-trash"></i></button>
        </div>
      `).join('');
    }

    // 4. Render daftar Struktur di CMS (terurut sesuai tampilan publik)
    const sList = document.getElementById('cms-struktur-list');
    if (sList) {
      const sortedStruktur = [
        ...state.struktur.filter(s => s.tipe === 'ketum').sort((a, b) => extractStartYear(a.jabatan) - extractStartYear(b.jabatan)),
        ...state.struktur.filter(s => s.tipe !== 'ketum').sort((a, b) => Number(a.urutan || 999) - Number(b.urutan || 999))
      ];
      sList.innerHTML = sortedStruktur.map((s, idx) => `
        <div class="d-flex justify-content-between align-items-center p-2 border rounded-3 mb-2 bg-light">
          <div class="d-flex align-items-center gap-2">
            <span class="badge bg-secondary bg-opacity-75">${idx + 1}</span>
            <img src="${escapeAttr(s.foto)}" width="42" height="42" class="rounded-circle object-fit-cover" onerror="this.src='assets/img/logo.png'">
            <div>
              <strong class="d-block small">${escapeHtml(s.nama)}</strong>
              <span class="small text-muted">${escapeHtml(s.jabatan)} &bull; <span class="text-primary fw-semibold">${s.tipe === 'ketum' ? 'Ketum Terdahulu' : 'Pengurus'}</span></span>
            </div>
          </div>
          <div class="d-flex gap-1">
            ${s.tipe !== 'ketum' ? `
              <button type="button" class="btn btn-sm btn-outline-secondary" title="Naik" onclick="moveStruktur('${escapeAttr(s.id)}', -1)"><i class="bi bi-arrow-up"></i></button>
              <button type="button" class="btn btn-sm btn-outline-secondary" title="Turun" onclick="moveStruktur('${escapeAttr(s.id)}', 1)"><i class="bi bi-arrow-down"></i></button>
            ` : ''}
            <button type="button" class="btn btn-sm btn-outline-primary" title="Edit" onclick="editStruktur('${escapeAttr(s.id)}')"><i class="bi bi-pencil-square"></i></button>
            <button type="button" class="btn btn-sm btn-outline-danger" title="Hapus" onclick="deleteStruktur('${escapeAttr(s.id)}')"><i class="bi bi-trash"></i></button>
          </div>
        </div>
      `).join('');
    }

    // 5. Render Verifikasi Alumni / Demisioner Pending & Update KPI
    const pending = state.alumni.filter(a => a.verifikasi === 'Menunggu Verifikasi');
    const pBadge = document.getElementById('pending-count-badge');
    if (pBadge) pBadge.textContent = pending.length;

    const kpiAng = document.getElementById('kpiTotalAnggota');
    const kpiPen = document.getElementById('kpiPendingVerif');
    const kpiBer = document.getElementById('kpiTotalBerita');
    const kpiStr = document.getElementById('kpiTotalStruktur');
    if (kpiAng) kpiAng.textContent = state.alumni.length;
    if (kpiPen) kpiPen.textContent = pending.length;
    if (kpiBer) kpiBer.textContent = state.berita.length;
    if (kpiStr) kpiStr.textContent = state.struktur.length;

    const vList = document.getElementById('cms-verifikasi-list');
    if (vList) {
      if (!pending.length) {
        vList.innerHTML = `<div class="alert alert-success mb-0"><i class="bi bi-check-circle me-2"></i>Tidak ada pendaftaran alumni/demisioner yang menunggu verifikasi.</div>`;
      } else {
        vList.innerHTML = pending.map(p => `
          <div class="p-3 border rounded-3 mb-3 bg-warning bg-opacity-10 border-warning">
            <div class="d-flex flex-wrap justify-content-between align-items-start gap-2">
              <div>
                <h6 class="fw-bold mb-1">${escapeHtml(p.nama)} <span class="badge bg-dark">${escapeHtml(p.status)} - Angkatan ${escapeHtml(p.angkatan)}</span></h6>
                <div class="small text-muted">
                  <i class="bi bi-google me-1"></i>${escapeHtml(p.email_google || '-')} &bull;
                  <i class="bi bi-telephone me-1"></i>${escapeHtml(p.telepon)} &bull;
                  <i class="bi bi-geo-alt me-1"></i>${escapeHtml(p.alamat)}
                </div>
              </div>
              <div class="d-flex gap-2">
                <button class="btn btn-sm btn-success" onclick="verifyRegistration('${escapeAttr(p.id)}', 'approve')"><i class="bi bi-check-lg me-1"></i>Verifikasi & Kirim Akun</button>
                <button class="btn btn-sm btn-outline-danger" onclick="verifyRegistration('${escapeAttr(p.id)}', 'reject')"><i class="bi bi-x-lg me-1"></i>Tolak</button>
              </div>
            </div>
          </div>
        `).join('');
      }
    }

    // 6. Render Daftar Akun Anggota & Admin (CRUD lengkap + Aktif/Nonaktif + Ubah Password + Hapus)
    const uList = document.getElementById('cms-users-list');
    if (uList) {
      uList.innerHTML = state.users.map(u => {
        const isAktif = (u.status_akun || 'Aktif') === 'Aktif';
        const isSelf = state.session && state.session.username.toLowerCase() === u.username.toLowerCase();
        return `
        <tr>
          <td class="fw-semibold">${escapeHtml(u.username)}</td>
          <td>${escapeHtml(u.nama)}</td>
          <td><span class="badge ${u.role === 'admin' ? 'bg-danger' : 'bg-primary'}">${escapeHtml(u.role)}</span></td>
          <td>${escapeHtml(u.angkatan || '-')}</td>
          <td class="small">${escapeHtml(u.email || '-')}</td>
          <td><span class="badge ${isAktif ? 'bg-success' : 'bg-secondary'}">${isAktif ? 'Aktif' : 'Nonaktif'}</span></td>
          <td class="text-center text-nowrap">
            <button type="button" class="btn btn-sm btn-outline-primary py-0 px-2" title="Edit Akun" onclick="openAdminUserModal('${escapeAttr(u.username)}')"><i class="bi bi-pencil-square"></i></button>
            <button type="button" class="btn btn-sm btn-outline-warning text-dark py-0 px-2" title="Ubah Password" onclick="openChangePasswordModal('${escapeAttr(u.username)}', '${escapeAttr(u.nama)}', '${escapeAttr(u.role)}')"><i class="bi bi-key-fill"></i></button>
            ${!isSelf ? `
              <button type="button" class="btn btn-sm ${isAktif ? 'btn-outline-secondary' : 'btn-outline-success'} py-0 px-2" title="${isAktif ? 'Nonaktifkan' : 'Aktifkan'}" onclick="toggleUserStatus('${escapeAttr(u.username)}')">
                <i class="bi ${isAktif ? 'bi-pause-circle' : 'bi-play-circle'}"></i>
              </button>
              <button type="button" class="btn btn-sm btn-outline-danger py-0 px-2" title="Hapus Akun" onclick="deleteUserAccount('${escapeAttr(u.username)}')"><i class="bi bi-trash"></i></button>
            ` : ''}
          </td>
        </tr>`;
      }).join('');
    }

    // 7. Render Tabel CRUD Semua Anggota (Alumni, Demisioner, Anggota Aktif)
    renderCmsAnggotaTable();
  }

  window.openAdminUserModal = function (username) {
    const titleEl = document.getElementById('adminUserModalTitle');
    const passLabel = document.getElementById('admUserPassLabel');
    const uInput = document.getElementById('admUserUsername');
    if (username) {
      const u = state.users.find(x => x.username.toLowerCase() === username.toLowerCase());
      if (!u) return;
      titleEl.textContent = 'Edit Akun Login';
      document.getElementById('admUserOrigUsername').value = u.username;
      uInput.value = u.username;
      uInput.readOnly = true;
      document.getElementById('admUserRole').value = u.role || 'anggota';
      document.getElementById('admUserNama').value = u.nama || '';
      document.getElementById('admUserAngkatan').value = u.angkatan || '-';
      document.getElementById('admUserEmail').value = u.email || '';
      document.getElementById('admUserStatus').value = u.status_akun || 'Aktif';
      document.getElementById('admUserPassword').value = '';
      document.getElementById('admUserPassword').required = false;
      passLabel.textContent = 'Password Baru (Opsional, kosongkan jika tetap)';
    } else {
      titleEl.textContent = 'Tambah Akun Login Baru';
      document.getElementById('admUserOrigUsername').value = '';
      uInput.value = '';
      uInput.readOnly = false;
      document.getElementById('admUserRole').value = 'anggota';
      document.getElementById('admUserNama').value = '';
      document.getElementById('admUserAngkatan').value = '';
      document.getElementById('admUserEmail').value = '';
      document.getElementById('admUserStatus').value = 'Aktif';
      document.getElementById('admUserPassword').value = '';
      document.getElementById('admUserPassword').required = true;
      passLabel.textContent = 'Password *';
    }
    new bootstrap.Modal(document.getElementById('adminUserModal')).show();
  };

  window.saveAdminUser = async function (e) {
    e.preventDefault();
    const orig = document.getElementById('admUserOrigUsername').value;
    const username = document.getElementById('admUserUsername').value.trim().replace(/\s+/g, '');
    const role = document.getElementById('admUserRole').value;
    const nama = document.getElementById('admUserNama').value.trim();
    const angkatan = document.getElementById('admUserAngkatan').value.trim() || '-';
    const email = document.getElementById('admUserEmail').value.trim();
    const status_akun = document.getElementById('admUserStatus').value;
    const password = document.getElementById('admUserPassword').value;

    if (orig) {
      const idx = state.users.findIndex(x => x.username.toLowerCase() === orig.toLowerCase());
      if (idx !== -1) {
        state.users[idx].role = role;
        state.users[idx].nama = nama;
        state.users[idx].angkatan = angkatan;
        state.users[idx].email = email;
        state.users[idx].status_akun = status_akun;
        if (password) state.users[idx].password = password;
      }
      showToast('Akun @' + orig + ' berhasil diperbarui!', 'success');
    } else {
      if (state.users.some(x => x.username.toLowerCase() === username.toLowerCase())) {
        showToast('Username sudah digunakan!', 'warning');
        return;
      }
      state.users.push({ username, password, nama, role, angkatan, email, status_akun });
      showToast('Akun @' + username + ' berhasil ditambahkan!', 'success');
    }

    saveJSON(STORAGE_KEYS.USERS, state.users);
    bootstrap.Modal.getInstance(document.getElementById('adminUserModal'))?.hide();
    renderCmsAll();
    if (state.config.gasUrl) {
      await gasPost({ action: 'upsertUser', user: { username, password, nama, role, angkatan, email, status_akun } });
    }
  };

  window.toggleUserStatus = async function (username) {
    const u = state.users.find(x => x.username.toLowerCase() === username.toLowerCase());
    if (!u) return;
    u.status_akun = (u.status_akun || 'Aktif') === 'Aktif' ? 'Nonaktif' : 'Aktif';
    saveJSON(STORAGE_KEYS.USERS, state.users);
    renderCmsAll();
    showToast(`Status akun @${u.username} diubah menjadi ${u.status_akun}.`, 'info');
    if (state.config.gasUrl) {
      await gasPost({ action: 'upsertUser', user: { username: u.username, nama: u.nama, role: u.role, angkatan: u.angkatan, email: u.email, status_akun: u.status_akun } });
    }
  };

  window.deleteUserAccount = async function (username) {
    if (!confirm(`Yakin ingin menghapus akun @${username}?`)) return;
    state.users = state.users.filter(x => x.username.toLowerCase() !== username.toLowerCase());
    saveJSON(STORAGE_KEYS.USERS, state.users);
    renderCmsAll();
    showToast(`Akun @${username} dihapus.`, 'info');
    if (state.config.gasUrl) {
      await gasPost({ action: 'deleteUser', username });
    }
  };

  window.openChangePasswordModal = function (username, nama, role) {
    document.getElementById('cpUsername').value = username;
    document.getElementById('cpDisplayInfo').textContent = `${nama} (@${username}) — ${role === 'admin' ? 'Administrator' : 'Anggota'}`;
    document.getElementById('cpNewPassword').value = '';
    document.getElementById('cpConfirmPassword').value = '';
    new bootstrap.Modal(document.getElementById('changePasswordModal')).show();
  };

  window.submitChangePassword = async function (e) {
    e.preventDefault();
    const username = document.getElementById('cpUsername').value;
    const newPass = document.getElementById('cpNewPassword').value;
    const confirmPass = document.getElementById('cpConfirmPassword').value;

    if (newPass !== confirmPass) {
      showToast('Konfirmasi password tidak cocok!', 'warning');
      return;
    }

    const idx = state.users.findIndex(u => u.username.toLowerCase() === username.toLowerCase());
    if (idx !== -1) {
      state.users[idx].password = newPass;
      saveJSON(STORAGE_KEYS.USERS, state.users);
    }

    let msg = `Password untuk @${username} berhasil diperbarui!`;
    if (state.config.gasUrl) {
      const res = await gasPost({ action: 'changePassword', username, new_password: newPass });
      if (res && res.ok) msg = res.message;
    }

    bootstrap.Modal.getInstance(document.getElementById('changePasswordModal'))?.hide();
    showToast(msg, 'success');
  };

  window.saveCmsContent = async function (e) {
    e.preventDefault();
    Object.keys(DEFAULT_CMS).forEach(k => {
      if (k === 'misi_list') return;
      const input = document.getElementById('cms_' + k);
      if (input) state.cms[k] = input.value;
    });
    const misiInputs = Array.from(document.querySelectorAll('.cms-misi-input')).map(el => el.value.trim()).filter(Boolean);
    if (misiInputs.length) {
      state.cms.misi_list = misiInputs;
      state.cms.misi_1 = misiInputs[0] || '';
      state.cms.misi_2 = misiInputs[1] || '';
    }
    saveJSON(STORAGE_KEYS.CMS, state.cms);
    renderCmsBindings();
    if (state.config.gasUrl) {
      await gasPost({ action: 'saveCms', cms: state.cms });
    }
    showToast('Seluruh konten & tulisan website berhasil diperbarui!', 'success');
  };

  window.addBeritaItem = async function (e) {
    e.preventDefault();
    const item = {
      id: 'brt-' + Date.now(),
      judul: document.getElementById('newBeritaJudul').value.trim(),
      kategori: document.getElementById('newBeritaKategori').value,
      penulis: document.getElementById('newBeritaPenulis').value.trim() || 'Redaksi An-Nabah',
      tanggal: document.getElementById('newBeritaTanggal').value || new Date().toISOString().slice(0, 10),
      gambar: document.getElementById('newBeritaGambar').value.trim() || 'assets/img/walpaper.jpg',
      ringkasan: document.getElementById('newBeritaRingkasan').value.trim(),
      konten: document.getElementById('newBeritaKonten').value.trim(),
      link_eksternal: document.getElementById('newBeritaLink').value.trim()
    };
    state.berita.unshift(item);
    saveJSON(STORAGE_KEYS.BERITA, state.berita);
    renderBeritaGrid();
    renderCmsAll();
    e.target.reset();
    if (state.config.gasUrl) await gasPost({ action: 'saveBerita', items: state.berita });
    showToast('Berita / Artikel berhasil ditambahkan!', 'success');
  };

  window.deleteBerita = async function (id) {
    state.berita = state.berita.filter(b => String(b.id) !== String(id));
    saveJSON(STORAGE_KEYS.BERITA, state.berita);
    renderBeritaGrid();
    renderCmsAll();
    if (state.config.gasUrl) await gasPost({ action: 'saveBerita', items: state.berita });
    showToast('Artikel dihapus.', 'info');
  };

  window.saveStrukturItem = async function (e) {
    e.preventDefault();
    const editId = document.getElementById('editStrukturId').value;
    const payload = {
      id: editId || ('str-' + Date.now()),
      tipe: document.getElementById('newStrukturTipe').value,
      nama: document.getElementById('newStrukturNama').value.trim(),
      jabatan: document.getElementById('newStrukturJabatan').value.trim(),
      foto: document.getElementById('newStrukturFoto').value.trim() || 'assets/img/logo.png',
      ig: document.getElementById('newStrukturIg').value.trim(),
      fb: document.getElementById('newStrukturFb').value.trim(),
      x: document.getElementById('newStrukturX').value.trim(),
      linkedin: document.getElementById('newStrukturLinkedin').value.trim()
    };

    if (editId) {
      const idx = state.struktur.findIndex(s => String(s.id) === String(editId));
      if (idx !== -1) {
        payload.urutan = state.struktur[idx].urutan || (idx + 1);
        state.struktur[idx] = payload;
      }
      showToast('Data struktur berhasil diperbarui!', 'success');
    } else {
      payload.urutan = state.struktur.length + 1;
      state.struktur.push(payload);
      showToast('Anggota struktur ditambahkan!', 'success');
    }

    saveJSON(STORAGE_KEYS.STRUKTUR, state.struktur);
    renderStruktur();
    renderCmsAll();
    resetStrukturForm();
    if (state.config.gasUrl) await gasPost({ action: 'saveStruktur', items: state.struktur });
  };

  window.editStruktur = function (id) {
    const item = state.struktur.find(s => String(s.id) === String(id));
    if (!item) return;
    document.getElementById('editStrukturId').value = item.id;
    document.getElementById('newStrukturTipe').value = item.tipe || 'pengurus';
    document.getElementById('newStrukturNama').value = item.nama || '';
    document.getElementById('newStrukturJabatan').value = item.jabatan || '';
    document.getElementById('newStrukturFoto').value = item.foto || '';
    document.getElementById('newStrukturIg').value = item.ig || '';
    document.getElementById('newStrukturFb').value = item.fb || '';
    document.getElementById('newStrukturX').value = item.x || '';
    document.getElementById('newStrukturLinkedin').value = item.linkedin || '';
    document.getElementById('btnSubmitStruktur').textContent = 'Simpan Perubahan Struktur';
    document.getElementById('btnCancelEditStruktur').classList.remove('d-none');
    document.getElementById('newStrukturNama').focus();
  };

  window.resetStrukturForm = function () {
    document.getElementById('editStrukturId').value = '';
    document.getElementById('newStrukturTipe').value = 'pengurus';
    document.getElementById('newStrukturNama').value = '';
    document.getElementById('newStrukturJabatan').value = '';
    document.getElementById('newStrukturFoto').value = '';
    document.getElementById('newStrukturIg').value = '';
    document.getElementById('newStrukturFb').value = '';
    document.getElementById('newStrukturX').value = '';
    document.getElementById('newStrukturLinkedin').value = '';
    document.getElementById('btnSubmitStruktur').textContent = '+ Tambah ke Struktur';
    document.getElementById('btnCancelEditStruktur').classList.add('d-none');
  };

  window.deleteStruktur = async function (id) {
    if (!confirm('Hapus anggota struktur ini?')) return;
    state.struktur = state.struktur.filter(s => String(s.id) !== String(id));
    saveJSON(STORAGE_KEYS.STRUKTUR, state.struktur);
    renderStruktur();
    renderCmsAll();
    if (state.config.gasUrl) await gasPost({ action: 'saveStruktur', items: state.struktur });
    showToast('Data struktur dihapus.', 'info');
  };

  window.moveStruktur = async function (id, dir) {
    const penguruses = state.struktur
      .filter(s => s.tipe !== 'ketum')
      .sort((a, b) => Number(a.urutan || 999) - Number(b.urutan || 999));
    const idx = penguruses.findIndex(s => String(s.id) === String(id));
    if (idx === -1) return;
    const swapIdx = idx + dir;
    if (swapIdx < 0 || swapIdx >= penguruses.length) return;
    const temp = penguruses[idx];
    penguruses[idx] = penguruses[swapIdx];
    penguruses[swapIdx] = temp;
    penguruses.forEach((p, i) => { p.urutan = i + 1; });

    const ketums = state.struktur.filter(s => s.tipe === 'ketum');
    state.struktur = [...ketums, ...penguruses];
    saveJSON(STORAGE_KEYS.STRUKTUR, state.struktur);
    renderStruktur();
    renderCmsAll();
    if (state.config.gasUrl) await gasPost({ action: 'saveStruktur', items: state.struktur });
  };

  /* ==================== CRUD SEMUA ANGGOTA (ALUMNI, DEMISIONER, ANGGOTA) ==================== */
  window.renderCmsAnggotaTable = function () {
    const tbody = document.getElementById('cms-anggota-crud-list');
    const infoEl = document.getElementById('cms-anggota-total-info');
    if (!tbody) return;

    const angSelect = document.getElementById('cmsAnggotaFilterAngkatan');
    if (angSelect && angSelect.options.length <= 1) {
      const years = [...new Set(state.alumni.map(a => String(a.angkatan)).filter(Boolean))].sort();
      years.forEach(y => {
        const opt = document.createElement('option');
        opt.value = y;
        opt.textContent = 'Angkatan ' + y;
        angSelect.appendChild(opt);
      });
    }

    const q = (document.getElementById('cmsAnggotaSearch')?.value || '').toLowerCase().trim();
    const st = document.getElementById('cmsAnggotaFilterStatus')?.value || '';
    const ang = document.getElementById('cmsAnggotaFilterAngkatan')?.value || '';
    const vf = document.getElementById('cmsAnggotaFilterVerif')?.value || '';

    const list = deduplicateAndSortAlumni(state.alumni).filter(a => {
      if (st && String(a.status) !== st) return false;
      if (ang && String(a.angkatan) !== ang) return false;
      if (vf && String(a.verifikasi || 'Terverifikasi') !== vf) return false;
      if (q) {
        const hay = `${a.nama} ${a.angkatan} ${a.telepon} ${a.alamat} ${a.jurusan || ''} ${a.jenjang || ''} ${a.email_google || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (infoEl) {
      infoEl.textContent = `Total ditampilkan: ${list.length} dari ${state.alumni.length} data`;
    }

    if (!list.length) {
      tbody.innerHTML = `<tr><td colspan="10" class="text-center py-3 text-muted">Tidak ada data anggota yang cocok.</td></tr>`;
      return;
    }

    tbody.innerHTML = list.map((a, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td>
          <img src="${escapeAttr(a.foto || 'assets/img/logo.png')}" width="34" height="34" class="rounded-circle object-fit-cover border" alt="" onerror="this.src='assets/img/logo.png'">
        </td>
        <td>
          <div class="fw-semibold">${escapeHtml(a.nama)}</div>
          ${a.ttl ? `<small class="text-muted">${escapeHtml(a.ttl)}</small>` : ''}
        </td>
        <td><span class="badge bg-secondary">${escapeHtml(a.angkatan)}</span></td>
        <td><span class="badge ${a.status === 'Demisioner' ? 'bg-warning text-dark' : (a.status === 'Anggota' ? 'bg-info text-dark' : 'bg-primary')}">${escapeHtml(a.status || 'Alumni')}</span></td>
        <td>${escapeHtml(a.telepon || '-')}</td>
        <td class="small">${escapeHtml(a.alamat || '-')}</td>
        <td class="small">${escapeHtml(a.jurusan || a.prodi || '-')}${a.jenjang ? ' &bull; ' + escapeHtml(a.jenjang) : ''}</td>
        <td><span class="badge ${a.verifikasi === 'Menunggu Verifikasi' ? 'bg-warning text-dark' : (a.verifikasi === 'Ditolak' ? 'bg-danger' : 'bg-success')}">${escapeHtml(a.verifikasi || 'Terverifikasi')}</span></td>
        <td class="text-center text-nowrap">
          <button type="button" class="btn btn-sm btn-outline-info py-0 px-2" title="Lihat Detail Lengkap" onclick="viewAdminMember('${escapeAttr(a.id)}')"><i class="bi bi-eye-fill"></i></button>
          <button type="button" class="btn btn-sm btn-outline-primary py-0 px-2" title="Edit" onclick="openAdminMemberModal('${escapeAttr(a.id)}')"><i class="bi bi-pencil-square"></i></button>
          <button type="button" class="btn btn-sm btn-outline-danger py-0 px-2" title="Hapus" onclick="deleteAdminMember('${escapeAttr(a.id)}')"><i class="bi bi-trash"></i></button>
        </td>
      </tr>
    `).join('');
  };

  window.viewAdminMember = function (id) {
    const m = state.alumni.find(a => String(a.id) === String(id));
    if (!m) return;
    const bodyEl = document.getElementById('adminViewMemberBody');
    bodyEl.innerHTML = `
      <div class="d-flex flex-wrap align-items-center gap-3 pb-3 mb-3 border-bottom">
        <img src="${escapeAttr(m.foto || 'assets/img/logo.png')}" width="84" height="84" class="rounded-circle object-fit-cover border border-3 border-primary shadow-sm" onerror="this.src='assets/img/logo.png'">
        <div>
          <h4 class="fw-bold text-primary-emphasis mb-1">${escapeHtml(m.nama)}</h4>
          <div class="d-flex flex-wrap gap-2">
            <span class="badge bg-primary">${escapeHtml(m.status || 'Alumni')}</span>
            <span class="badge" style="background:#003366;color:#FFD700;">Angkatan ${escapeHtml(m.angkatan || '-')}</span>
            <span class="badge ${m.verifikasi === 'Menunggu Verifikasi' ? 'bg-warning text-dark' : (m.verifikasi === 'Ditolak' ? 'bg-danger' : 'bg-success')}">${escapeHtml(m.verifikasi || 'Terverifikasi')}</span>
          </div>
        </div>
      </div>
      <div class="row g-3 small">
        <div class="col-md-6"><div class="p-2 bg-light rounded border"><strong>Prodi / Jurusan:</strong><br>${escapeHtml(m.jurusan || m.prodi || '-')}</div></div>
        <div class="col-md-6"><div class="p-2 bg-light rounded border"><strong>Jenjang Kaderisasi:</strong><br>${escapeHtml(m.jenjang || '-')}</div></div>
        <div class="col-md-6"><div class="p-2 bg-light rounded border"><strong>No Telepon / WA:</strong><br>${escapeHtml(m.telepon || '-')}</div></div>
        <div class="col-md-6"><div class="p-2 bg-light rounded border"><strong>Email Google:</strong><br>${escapeHtml(m.email_google || '-')}</div></div>
        <div class="col-md-6"><div class="p-2 bg-light rounded border"><strong>Tempat, Tanggal Lahir:</strong><br>${escapeHtml(m.ttl || '-')}</div></div>
        <div class="col-md-6"><div class="p-2 bg-light rounded border"><strong>Pekerjaan / Aktivitas:</strong><br>${escapeHtml(m.pekerjaan || '-')}</div></div>
        <div class="col-12"><div class="p-2 bg-light rounded border"><strong>Alamat Lengkap:</strong><br>${escapeHtml(m.alamat || '-')}</div></div>
        <div class="col-12"><div class="p-2 bg-light rounded border"><strong>Bio / Catatan:</strong><br>${escapeHtml(m.bio || '-')}</div></div>
      </div>
    `;
    const editBtn = document.getElementById('btnEditFromViewModal');
    if (editBtn) {
      editBtn.onclick = function () {
        bootstrap.Modal.getInstance(document.getElementById('adminViewMemberModal'))?.hide();
        openAdminMemberModal(m.id);
      };
    }
    new bootstrap.Modal(document.getElementById('adminViewMemberModal')).show();
  };

  window.handlePhotoUpload = function (fileInput, targetInputId, previewImgId) {
    const file = fileInput && fileInput.files && fileInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
      const img = new Image();
      img.onload = function () {
        const canvas = document.createElement('canvas');
        const maxSide = 220;
        const scale = Math.min(maxSide / img.width, maxSide / img.height, 1);
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
        const target = document.getElementById(targetInputId);
        const preview = document.getElementById(previewImgId);
        if (target) target.value = dataUrl;
        if (preview) preview.src = dataUrl;
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };

  window.openAdminMemberModal = function (id) {
    const titleEl = document.getElementById('adminMemberModalTitle');
    const prevEl = document.getElementById('admMemberFotoPreview');
    if (id) {
      const m = state.alumni.find(a => String(a.id) === String(id));
      if (!m) return;
      titleEl.textContent = 'Edit Data Anggota';
      document.getElementById('admMemberId').value = m.id;
      document.getElementById('admMemberNama').value = m.nama || '';
      document.getElementById('admMemberAngkatan').value = m.angkatan || '';
      document.getElementById('admMemberStatus').value = m.status || 'Alumni';
      document.getElementById('admMemberVerifikasi').value = m.verifikasi || 'Terverifikasi';
      document.getElementById('admMemberTelepon').value = m.telepon || '';
      document.getElementById('admMemberEmail').value = m.email_google || '';
      document.getElementById('admMemberTtl').value = m.ttl || '';
      document.getElementById('admMemberJurusan').value = m.jurusan || m.prodi || '';
      document.getElementById('admMemberJenjang').value = m.jenjang || '';
      document.getElementById('admMemberFoto').value = m.foto || '';
      if (prevEl) prevEl.src = m.foto || 'assets/img/logo.png';
      document.getElementById('admMemberAlamat').value = m.alamat || '';
    } else {
      titleEl.textContent = 'Tambah Data Anggota Baru';
      document.getElementById('admMemberId').value = '';
      document.getElementById('admMemberNama').value = '';
      document.getElementById('admMemberAngkatan').value = new Date().getFullYear();
      document.getElementById('admMemberStatus').value = 'Anggota';
      document.getElementById('admMemberVerifikasi').value = 'Terverifikasi';
      document.getElementById('admMemberTelepon').value = '';
      document.getElementById('admMemberEmail').value = '';
      document.getElementById('admMemberTtl').value = '';
      document.getElementById('admMemberJurusan').value = '';
      document.getElementById('admMemberJenjang').value = '';
      document.getElementById('admMemberFoto').value = '';
      if (prevEl) prevEl.src = 'assets/img/logo.png';
      document.getElementById('admMemberAlamat').value = '';
    }
    new bootstrap.Modal(document.getElementById('adminMemberModal')).show();
  };

  window.saveAdminMember = async function (e) {
    e.preventDefault();
    const id = document.getElementById('admMemberId').value;
    const rec = {
      id: id || ('ADM-' + Date.now()),
      nama: document.getElementById('admMemberNama').value.trim(),
      angkatan: document.getElementById('admMemberAngkatan').value.trim(),
      status: document.getElementById('admMemberStatus').value,
      verifikasi: document.getElementById('admMemberVerifikasi').value,
      telepon: document.getElementById('admMemberTelepon').value.trim() || '-',
      email_google: document.getElementById('admMemberEmail').value.trim(),
      ttl: document.getElementById('admMemberTtl').value.trim(),
      jurusan: document.getElementById('admMemberJurusan').value.trim(),
      jenjang: document.getElementById('admMemberJenjang').value.trim(),
      foto: document.getElementById('admMemberFoto').value.trim(),
      alamat: document.getElementById('admMemberAlamat').value.trim() || '-'
    };

    if (id) {
      const idx = state.alumni.findIndex(a => String(a.id) === String(id));
      if (idx !== -1) state.alumni[idx] = Object.assign({}, state.alumni[idx], rec);
      showToast('Data anggota diperbarui!', 'success');
    } else {
      state.alumni.unshift(rec);
      showToast('Anggota baru berhasil ditambahkan!', 'success');
    }

    saveJSON(STORAGE_KEYS.ALUMNI, state.alumni);
    bootstrap.Modal.getInstance(document.getElementById('adminMemberModal'))?.hide();
    renderAlumniTable();

    // Otomatis buat akun & kirim username/password ke email jika email diisi & checkbox aktif
    const shouldSendAccount = document.getElementById('admMemberSendAccount')?.checked;
    if (shouldSendAccount && rec.email_google && rec.verifikasi === 'Terverifikasi') {
      const alreadyHasUser = state.users.some(u => u.email && u.email.toLowerCase() === rec.email_google.toLowerCase());
      if (!alreadyHasUser) {
        const cleanName = rec.nama.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 10) || 'kader';
        const username = cleanName + String(rec.angkatan).slice(-2) + Math.floor(100 + Math.random() * 900);
        const password = 'PMII-' + Math.random().toString(36).slice(-6).toUpperCase();
        const newUser = {
          username,
          password,
          nama: rec.nama,
          role: 'anggota',
          angkatan: rec.angkatan,
          email: rec.email_google,
          status_akun: 'Aktif'
        };
        state.users.push(newUser);
        saveJSON(STORAGE_KEYS.USERS, state.users);

        let emailStatus = '(Tersimpan lokal)';
        if (state.config.gasUrl) {
          const res = await gasPost({ action: 'createAccountAndSendEmail', user: Object.assign({}, newUser, { status: rec.status }) });
          if (res && res.ok) emailStatus = `(Email kredensial terkirim ke ${rec.email_google})`;
        }
        alert(`DATA & AKUN BERHASIL DIBUAT!\n\nNama: ${rec.nama}\nEmail: ${rec.email_google}\nUsername: ${username}\nPassword: ${password}\n${emailStatus}`);
      }
    }

    syncAllAlumniViews();
    if (state.config.gasUrl) await gasPost({ action: 'saveAlumniDirect', items: state.alumni });
  };

  window.deleteAdminMember = async function (id) {
    if (!confirm('Yakin ingin menghapus data anggota ini?')) return;
    state.alumni = state.alumni.filter(a => String(a.id) !== String(id));
    syncAllAlumniViews();
    if (state.config.gasUrl) await gasPost({ action: 'saveAlumniDirect', items: state.alumni });
    showToast('Data anggota dihapus.', 'info');
  };

  window.verifyRegistration = async function (id, decision) {
    const idx = state.alumni.findIndex(a => String(a.id) === String(id));
    if (idx === -1) return;
    const rec = state.alumni[idx];

    if (decision === 'approve') {
      rec.verifikasi = 'Terverifikasi';
      const cleanName = rec.nama.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 10) || 'kader';
      const username = cleanName + String(rec.angkatan).slice(-2) + Math.floor(100 + Math.random() * 900);
      const password = 'PMII-' + Math.random().toString(36).slice(-6).toUpperCase();

      state.users.push({
        username,
        password,
        nama: rec.nama,
        role: 'anggota',
        angkatan: rec.angkatan,
        email: rec.email_google,
        status_akun: 'Aktif'
      });
      saveJSON(STORAGE_KEYS.USERS, state.users);
      saveJSON(STORAGE_KEYS.ALUMNI, state.alumni);

      let gasNote = '';
      if (state.config.gasUrl) {
        const res = await gasPost({ action: 'verifyAlumni', id, decision: 'approve' });
        if (res && res.ok) gasNote = ` (Email terkirim ke ${rec.email_google})`;
      }

      alert(`VERIFIKASI BERHASIL!\n\nNama: ${rec.nama}\nEmail: ${rec.email_google}\nUsername: ${username}\nPassword: ${password}${gasNote}`);
    } else {
      rec.verifikasi = 'Ditolak';
      saveJSON(STORAGE_KEYS.ALUMNI, state.alumni);
      if (state.config.gasUrl) {
        await gasPost({ action: 'verifyAlumni', id, decision: 'reject', reason: 'Data tidak sesuai kriteria.' });
      }
      showToast('Pendaftaran ditolak.', 'warning');
    }

    renderAlumniTable();
    renderCmsAll();
  };

  window.saveGasConfig = async function (e) {
    e.preventDefault();
    state.config.gasUrl = document.getElementById('cfgGasUrl').value.trim();
    state.config.googleClientId = document.getElementById('cfgGoogleClientId').value.trim();
    saveJSON(STORAGE_KEYS.CONFIG, state.config);
    initGoogleSignIn();
    showToast('Konfigurasi Google Apps Script & OAuth disimpan!', 'success');
  };

  window.pushAllToGas = async function () {
    if (!state.config.gasUrl) {
      showToast('Masukkan URL Web App Google Apps Script terlebih dahulu.', 'warning');
      return;
    }
    showToast('Menyinkronkan seluruh data ke Google Sheets...', 'info');
    await gasPost({ action: 'saveCms', cms: state.cms });
    await gasPost({ action: 'saveBerita', items: state.berita });
    await gasPost({ action: 'saveStruktur', items: state.struktur });
    await gasPost({ action: 'seedAlumni', items: state.alumni });
    showToast('Sinkronisasi ke Google Sheets selesai!', 'success');
  };

  /* ==================== UTILITIES ==================== */
  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  function showToast(msg, type) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const id = 't-' + Date.now();
    const bg = type === 'success' ? 'bg-success' : type === 'danger' ? 'bg-danger' : type === 'warning' ? 'bg-warning text-dark' : 'bg-primary';
    container.insertAdjacentHTML('beforeend', `
      <div id="${id}" class="toast align-items-center text-white ${bg} border-0 show mb-2 shadow" role="alert">
        <div class="d-flex">
          <div class="toast-body fw-semibold">${escapeHtml(msg)}</div>
          <button type="button" class="btn-close ${type === 'warning' ? '' : 'btn-close-white'} me-2 m-auto" onclick="this.closest('.toast').remove()"></button>
        </div>
      </div>
    `);
    setTimeout(() => document.getElementById(id)?.remove(), 4500);
  }

  function renderAllPublic() {
    renderCmsBindings();
    renderBeritaGrid();
    renderStruktur();
    renderAlumniTable();
    renderAuthView();
  }

  /* ==================== INIT ==================== */
  document.addEventListener('DOMContentLoaded', function () {
    renderAllPublic();
    initGoogleSignIn();
    syncFromGas();

    // Cek jika diarahkan dari halaman sekunder (mis. team.html atau databasealumni.html)
    const pendingView = sessionStorage.getItem('pmii_redirect_view');
    if (pendingView) {
      sessionStorage.removeItem('pmii_redirect_view');
      navigateTo(pendingView);
    }
  });
})();
