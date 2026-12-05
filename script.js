const song = document.querySelector('#song');
const music = document.querySelector('#music');
const musicLabel = document.querySelector('#music-label');
const musicStatus = document.querySelector('#music-status');

function showMusicStatus(message) {
  musicStatus.textContent = message;
  musicStatus.hidden = !message;
}

function syncMusic() {
  const playing = !song.paused;
  music.setAttribute('aria-label', playing ? 'Pause Falak Tak' : 'Play Falak Tak');
  musicLabel.textContent = playing ? 'Pause music' : 'Play music';
}

function playSong() {
  song.play().catch(() => {
    showMusicStatus('Tap Play music to start Falak Tak.');
  });
}

music.hidden = false;
music.addEventListener('click', () => {
  if (song.paused) playSong();
  else song.pause();
});
song.addEventListener('playing', () => {
  syncMusic();
  showMusicStatus('');
});
song.addEventListener('pause', syncMusic);
song.querySelector('source').addEventListener('error', () => {
  showMusicStatus('The song could not load. Refresh the page and try again.');
});

function celebrate() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelector('.confetti')?.remove();
  const shower = document.createElement('div');
  shower.className = 'confetti';
  shower.setAttribute('aria-hidden', 'true');
  const colors = ['#edc891', '#f49dac', '#fff3dc', '#dc876c'];
  for (let i = 0; i < 45; i++) {
    const petal = document.createElement('i');
    petal.style.setProperty('--x', Math.random() * 100 + '%');
    petal.style.setProperty('--c', colors[i % colors.length]);
    petal.style.setProperty('--t', 2 + Math.random() * 1.8 + 's');
    petal.style.setProperty('--d', Math.random() * .65 + 's');
    petal.style.setProperty('--drift', Math.random() * 100 - 50 + 'px');
    shower.append(petal);
  }
  document.body.append(shower);
  setTimeout(() => shower.remove(), 4600);
}

document.querySelector('#open').addEventListener('click', () => {
  playSong();
  celebrate();
});
document.querySelector('#celebrate').addEventListener('click', celebrate);

const viewer = document.querySelector('#viewer');
const slides = [...document.querySelectorAll('.gallery a')];
const enlarged = viewer.querySelector('img');
let active = 0;

function showPhoto(index) {
  active = (index + slides.length) % slides.length;
  enlarged.src = slides[active].href;
  enlarged.alt = slides[active].querySelector('img').alt;
  viewer.querySelector('figcaption').textContent = enlarged.alt + ' · ' + (active + 1) + '/' + slides.length;
}

slides.forEach((link, index) => {
  link.addEventListener('click', event => {
    if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showPhoto(index);
    viewer.showModal();
  });
});
viewer.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.querySelector('.previous').addEventListener('click', () => showPhoto(active - 1));
viewer.querySelector('.next').addEventListener('click', () => showPhoto(active + 1));
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showPhoto(active - 1);
  if (event.key === 'ArrowRight') showPhoto(active + 1);
});
