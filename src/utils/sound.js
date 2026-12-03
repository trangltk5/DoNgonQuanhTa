let audioCtx = null;

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      audioCtx = new AudioContext();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(freq = 523.25, duration = 0.12, type = 'sine', volume = 0.08, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playPop(muted) {
  if (muted) return;
  playTone(620, 0.08, 'triangle', 0.07);
}

export function playSwipeRight(muted) {
  if (muted) return;
  playTone(523.25, 0.09, 'sine', 0.07, 0);
  playTone(659.25, 0.11, 'sine', 0.07, 0.06);
}

export function playSwipeLeft(muted) {
  if (muted) return;
  playTone(340, 0.09, 'triangle', 0.05, 0);
  playTone(260, 0.1, 'triangle', 0.04, 0.05);
}

export function playCelebrate(muted) {
  if (muted) return;
  playTone(523.25, 0.14, 'triangle', 0.08, 0);
  playTone(659.25, 0.14, 'triangle', 0.08, 0.08);
  playTone(783.99, 0.18, 'triangle', 0.09, 0.16);
  playTone(1046.5, 0.28, 'sine', 0.09, 0.24);
}
