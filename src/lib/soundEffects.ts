import { StepEventKind } from './pythonPuzzleEngine';

let audioCtx: AudioContext | null = null;

const getAudioContext = (): AudioContext | null => {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctor) {
      audioCtx = new Ctor();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
};

const playTone = (
  freq: number,
  durationMs: number,
  type: OscillatorType = 'sine',
  gainValue = 0.05,
  delayMs = 0
) => {
  const ctx = getAudioContext();
  if (!ctx) return;

  const start = ctx.currentTime + delayMs / 1000;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(gainValue, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + durationMs / 1000);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + durationMs / 1000);
};

export function playStepSound(event: StepEventKind, muted: boolean) {
  if (muted) return;
  switch (event) {
    case 'move':
      playTone(340, 70, 'triangle', 0.035);
      break;
    case 'turn':
      playTone(420, 60, 'sine', 0.03);
      break;
    case 'collect':
      playTone(587, 90, 'sine', 0.055);
      playTone(880, 140, 'sine', 0.055, 70);
      break;
    case 'push':
      playTone(190, 110, 'square', 0.03);
      break;
    case 'build':
      playTone(260, 80, 'triangle', 0.045);
      playTone(390, 110, 'triangle', 0.045, 70);
      break;
    case 'print':
      playTone(523, 90, 'sine', 0.045);
      break;
    case 'error':
      playTone(180, 180, 'sawtooth', 0.04);
      break;
    case 'win':
      playTone(523.25, 110, 'triangle', 0.06, 0);
      playTone(659.25, 110, 'triangle', 0.06, 90);
      playTone(783.99, 140, 'triangle', 0.06, 180);
      playTone(1046.5, 260, 'triangle', 0.06, 280);
      break;
    default:
      break;
  }
}
