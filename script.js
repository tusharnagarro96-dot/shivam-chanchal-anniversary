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

const flowerButton = document.querySelector('#celebrate');
const flowerLabel = document.querySelector('#flower-label');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let flowerShower;
let previewTimer;

function stopFlowerShower() {
  clearTimeout(previewTimer);
  flowerShower?.remove();
  flowerShower = null;
  flowerButton.setAttribute('aria-pressed', 'false');
  flowerLabel.textContent = 'Shower flowers';
}

function startFlowerShower() {
  if (reducedMotion.matches || flowerShower) return;
  flowerShower = document.createElement('div');
  flowerShower.className = 'flower-shower';
  flowerShower.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 48; i++) {
    const flake = document.createElement('span');
    const bloom = document.createElement('i');
    const variety = i % 8;
    bloom.className = variety < 3 ? 'rose-red' : variety < 6 ? 'rose-pink' : variety === 6 ? 'marigold' : 'jasmine';
    const duration = 5.5 + Math.random() * 4.5;
    flake.style.setProperty('--x', (i + Math.random()) / 48 * 100 + '%');
    flake.style.setProperty('--size', 15 + Math.random() * 25 + 'px');
    flake.style.setProperty('--duration', duration + 's');
    flake.style.setProperty('--delay', -Math.random() * duration + 's');
    flake.style.setProperty('--drift', (Math.random() * 140 - 70) + 'px');
    flake.style.setProperty('--spin', (Math.random() < .5 ? -1 : 1) * (240 + Math.random() * 260) + 'deg');
    flake.append(bloom);
    flowerShower.append(flake);
  }
  document.body.append(flowerShower);
  flowerButton.setAttribute('aria-pressed', 'true');
  flowerLabel.textContent = 'Stop flowers';
}

document.querySelector('#open').addEventListener('click', () => {
  playSong();
  if (flowerShower || reducedMotion.matches) return;
  startFlowerShower();
  previewTimer = setTimeout(stopFlowerShower, 4800);
});
flowerButton.addEventListener('click', () => {
  if (flowerShower) stopFlowerShower();
  else startFlowerShower();
});
reducedMotion.addEventListener('change', event => {
  if (event.matches) stopFlowerShower();
});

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
