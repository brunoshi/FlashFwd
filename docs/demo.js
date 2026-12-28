const player = document.getElementById('player');
const canvas = document.getElementById('scene');
const speed = document.getElementById('speed');
const playButton = document.getElementById('play');
const ctx = canvas.getContext('2d');

let rate = 1;
let time = 0;
let last = 0;
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;

function frame(now) {
  if (playing) time += ((now - last) / 1000) * rate;
  last = now;
  drawScene(ctx, canvas.width, canvas.height, time);
  requestAnimationFrame(frame);
}

function setRate(value) {
  rate = Math.min(16, Math.max(0.25, value));
  speed.textContent = `${rate.toFixed(2)}×`;
}

function setPlaying(value) {
  playing = value;
  playButton.textContent = playing ? playButton.dataset.pause : playButton.dataset.play;
}

const actions = {
  '+': () => setRate(rate + 0.25),
  '-': () => setRate(rate - 0.25),
  s: () => setRate(rate === 2 ? 1 : 2),
  f: () => {
    const change = document.fullscreenElement
      ? document.exitFullscreen()
      : player.requestFullscreen?.();
    change?.catch(() => {});
  },
};

document.querySelectorAll('[data-action]').forEach((button) => {
  button.addEventListener('click', () => actions[button.dataset.action]());
});
playButton.addEventListener('click', () => setPlaying(!playing));

addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const key = event.key.toLowerCase();
  if (!Object.hasOwn(actions, key)) return;
  event.preventDefault();
  if (event.repeat && (key === 's' || key === 'f')) return;
  actions[key]();
  const button = document.querySelector(`[data-action="${key}"]`);
  button.classList.add('pressed');
  setTimeout(() => button.classList.remove('pressed'), 120);
});

setPlaying(playing);
requestAnimationFrame((now) => { last = now; frame(now); });
