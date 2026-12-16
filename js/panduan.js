// Panduan perawatan luka: tombol di header, kartu pengantar (sekali), tampilan layar penuh, dan halaman penutup.
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const LS = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const IMG = 'assets/panduan-luka.jpg?v=2';
  let kembali = null;
  function buka(dari) {
    const v = $('pandu'); if (!v.hidden) return;
    kembali = dari || document.activeElement;
    const im = $('pdImg'); if (!im.getAttribute('src')) im.src = IMG; // dimuat saat pertama dibuka
    v.hidden = false; document.body.style.overflow = 'hidden'; $('pdTutup').focus(); tutupKartu();
  }
  function tutup() { const v = $('pandu'); if (v.hidden) return; v.hidden = true; document.body.style.overflow = ''; if (kembali && kembali.focus) try { kembali.focus(); } catch (e) {} }
  function tutupKartu() { $('kartuPanduan').hidden = true; LS.set('kp_pg', '1'); }
  $('bPanduan').addEventListener('click', e => buka(e.currentTarget));
  $('bPanduan2').addEventListener('click', e => buka(e.currentTarget));
  $('bKartuPanduan').addEventListener('click', e => buka(e.currentTarget));
  $('bTutupKartu').addEventListener('click', tutupKartu);
  $('pdTutup').addEventListener('click', tutup);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') tutup(); });
  if (!LS.get('kp_pg')) $('kartuPanduan').hidden = false; // kartu hanya terlihat saat tampilan percakapan terbuka
})();
