// Menu ponsel
const toggle = document.querySelector('.nav__toggle');
const menu = document.getElementById('menu');
const setMenu = open => {
  toggle.setAttribute('aria-expanded', open);
  menu.classList.toggle('is-open', open);
  document.body.style.overflow = open ? 'hidden' : '';
};
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => {
  if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
});
matchMedia('(min-width: 861px)').addEventListener('change', () => setMenu(false));

// Video diputar di halaman. Kalau pemutar YouTube tidak bisa jalan, tautannya membuka YouTube.
const player = document.querySelector('.player');
if (player) {
const label = player.querySelector('.player__btn').lastChild;
const YT = 'https://www.youtube-nocookie.com';
let embed = window.origin !== 'null'; // file lokal dan pratinjau terisolasi ditolak YouTube
if (!embed) label.textContent = 'Tonton di YouTube';
player.addEventListener('click', e => {
  if (!embed || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  if (player.querySelector('iframe')) return;
  label.textContent = 'Memuat video';
  const f = document.createElement('iframe');
  f.src = `${YT}/embed/${player.dataset.yt}?autoplay=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
  f.title = 'Video turunan oleh Rudi Berlian';
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  const stop = () => { clearInterval(ping); clearTimeout(limit); removeEventListener('message', hear); };
  const fail = () => { stop(); f.remove(); embed = false; label.textContent = 'Tonton di YouTube'; };
  const hear = m => {
    if (m.source !== f.contentWindow || m.origin !== YT) return;
    if (String(m.data).includes('"onError"')) return fail();
    stop();
    player.classList.add('is-playing');
    player.removeAttribute('href');
    f.focus();
  };
  const ping = setInterval(() => { try { f.contentWindow.postMessage('{"event":"listening","id":1,"channel":"widget"}', YT); } catch {} }, 300);
  const limit = setTimeout(fail, 8000);
  addEventListener('message', hear);
  player.append(f);
});

}

// Formulir menyusun pesan WhatsApp
const form = document.querySelector('.form');
if (form) {
const area = form.querySelector('#area');
const message = () => {
  const val = name => form.querySelector(`[name=${name}]:checked`).value;
  const mapel = [...form.querySelectorAll('[name=m]:checked')].map(i => i.value);
  const list = mapel.length > 1 ? `${mapel.slice(0, -1).join(', ')} dan ${mapel.at(-1)}` : mapel[0] || '';
  const online = val('c') === 'online';
  const cara = (online ? 'secara online' : 'tatap muka') + (area.value ? ` ${online ? 'dari' : 'di'} ${area.value}` : '');
  const kur = form.querySelector('#kur').value;
  const program = kur === 'Persiapan TKA' ? 'persiapan TKA' : `kurikulum ${kur}`;
  return `Halo Pak Rudi, saya ingin tanya les privat${list ? ` ${list}` : ''} untuk siswa ${val('j')}, ${program}, ${cara}.`;
};
const show = () => { form.querySelector('.msg').textContent = message(); };
form.addEventListener('change', show);
form.addEventListener('submit', e => {
  e.preventDefault();
  location.href = `${form.action}?text=${encodeURIComponent(message())}`;
});
show();
}

// Tombol WhatsApp di ponsel: muncul setelah tombol hero lewat, hilang di bagian kontak
const bar = document.querySelector('.wabar');
const seen = new Map();
const io = new IntersectionObserver(list => {
  list.forEach(e => seen.set(e.target, e.isIntersecting));
  bar.hidden = [...seen.values()].some(Boolean);
});
io.observe(document.querySelector('.hero, [data-hero]'));
io.observe(document.querySelector('#kontak'));
