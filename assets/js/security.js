/**
 * Anti-Inspect & Content Protection - PMII Rayon An-Nabah
 * Menonaktifkan klik kanan, shortcut DevTools, View Source, dan deteksi DevTools.
 */
(function () {
  'use strict';

  // 1. Blokir klik kanan
  document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
  });

  // 2. Blokir shortcut keyboard inspect / view-source / save
  document.addEventListener('keydown', function (e) {
    const key = (e.key || '').toUpperCase();
    const ctrlOrCmd = e.ctrlKey || e.metaKey;

    if (
      key === 'F12' ||
      (ctrlOrCmd && e.shiftKey && ['I', 'J', 'C', 'K'].includes(key)) ||
      (ctrlOrCmd && ['U', 'S'].includes(key))
    ) {
      e.preventDefault();
      e.stopPropagation();
      showShieldNotice();
      return false;
    }
  });

  // 3. Blokir drag gambar & select teks di luar form input
  document.addEventListener('dragstart', function (e) {
    if (e.target && e.target.tagName === 'IMG') {
      e.preventDefault();
    }
  });

  document.addEventListener('selectstart', function (e) {
    const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
    if (!['INPUT', 'TEXTAREA', 'SELECT', 'OPTION'].includes(tag)) {
      e.preventDefault();
    }
  });

  function showShieldNotice() {
    const overlay = document.getElementById('inspect-shield-overlay');
    if (overlay) {
      overlay.classList.add('show');
    }
  }

  function hideShieldNotice() {
    const overlay = document.getElementById('inspect-shield-overlay');
    if (overlay) {
      overlay.classList.remove('show');
    }
  }

  // 4. Deteksi perubahan ukuran jendela akibat DevTools docked
  let devtoolsOpen = false;
  setInterval(function () {
    const threshold = 170;
    const widthDiff = window.outerWidth - window.innerWidth > threshold;
    const heightDiff = window.outerHeight - window.innerHeight > threshold;
    if (widthDiff || heightDiff) {
      if (!devtoolsOpen) {
        devtoolsOpen = true;
        showShieldNotice();
      }
    } else if (devtoolsOpen) {
      devtoolsOpen = false;
      hideShieldNotice();
    }
  }, 900);

  window.closeInspectShield = function () {
    const threshold = 170;
    const widthDiff = window.outerWidth - window.innerWidth > threshold;
    const heightDiff = window.outerHeight - window.innerHeight > threshold;
    if (!widthDiff && !heightDiff) {
      hideShieldNotice();
    }
  };
})();
