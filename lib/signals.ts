// Pure signal math shared by the camera and simulation paths. No DOM, no I/O.
import { sideWord } from './format.ts';

export type FaceSample = {
  pitch: number; // head pitch, degrees
  roll: number; // angle of the eye line in the raw camera image, degrees
  iod: number; // inter-ocular distance, px
  cx: number; // midpoint between the eyes, px from the left of the raw frame
  noseY: number; // nose tip, px from top of frame
  blink: number; // 0..1, mean of both eyeBlink blendshapes
  shoulders: Shoulders | null; // null when the pose model cannot see both shoulders
};

/** Midpoint height and width of the shoulder line, px. */
export type Shoulders = { y: number; w: number };

export type Baseline = { pitch: number; roll: number; iod: number; cx: number; noseY: number; shoulders: Shoulders | null };

/** What the front camera can tell about the desk: frame size, iris width and eye height in px, brightness of the face and of the rest, 0..1. */
export type SetupSample = { w: number; h: number; iris: number; eyeY: number; face: number; room: number };

// Laptop and USB webcams see roughly 60 to 70 degrees across; 65 keeps the estimates within about 15%.
const CAMERA_HFOV_DEG = 65;
// The iris is close to 11.7 mm wide in nearly every adult, so it works as a ruler in the image.
const IRIS_MM = 11.7;
const focalPx = (w: number) => w / 2 / Math.tan((CAMERA_HFOV_DEG / 2) * (Math.PI / 180));

export const screenDistanceCm = (s: SetupSample) => (s.iris > 0 ? (focalPx(s.w) * IRIS_MM) / s.iris / 10 : null);

/** Degrees the eyes sit above the camera's line of sight. A camera on top of a screen that is too low looks up at you. */
export const eyeAboveCameraDeg = (s: SetupSample) => (Math.atan2(s.h / 2 - s.eyeY, focalPx(s.w)) * 180) / Math.PI;

export type SetupCheck = { key: 'distance' | 'height' | 'light' | 'backlight'; label: string; ok: boolean; value: string; tip: string };

/** Desk setup from a few seconds of front-camera frames: screen distance and height, and lighting. */
export function setupReport(samples: SetupSample[]) {
  const m = (f: (s: SetupSample) => number) => median(samples.map(f));
  const dists = samples.map(screenDistanceCm).filter((d) => d !== null);
  const dist = dists.length ? Math.round(median(dists)) : null;
  const angle = m(eyeAboveCameraDeg);
  const face = m((s) => s.face);
  const room = m((s) => s.room);
  const checks: SetupCheck[] = [
    dist === null
      ? { key: 'distance', label: 'Jarak ke layar', ok: true, value: 'nggak kebaca', tip: 'Iris matamu kurang jelas. Coba lagi dengan cahaya dari depan.' }
      : {
          key: 'distance',
          label: 'Jarak ke layar',
          ok: dist >= 50 && dist <= 80,
          value: `sekitar ${dist} cm`,
          tip:
            dist < 50
              ? 'Kedeketan. Mundurin kursi atau dorong layar sampai sekitar satu lengan, 50 sampai 75 cm.'
              : dist > 80
                ? 'Kejauhan, mata jadi kerja keras baca tulisan. Dekatin sampai sekitar satu lengan, atau gedein tulisannya.'
                : 'Pas, sekitar satu lengan.',
        },
    {
      key: 'height',
      label: 'Tinggi layar',
      ok: angle <= 10 && angle >= -10,
      value: angle > 10 ? 'kerendahan' : angle < -10 ? 'ketinggian' : 'pas',
      tip:
        angle > 10
          ? 'Kamera ngelihat kamu dari bawah, jadi kepalamu nunduk. Naikin layar pakai stand atau tumpukan buku sampai bagian atasnya setinggi mata.'
          : angle < -10
            ? 'Layarnya ketinggian, kepalamu jadi mendongak. Turunin sampai bagian atasnya setinggi mata.'
            : 'Bagian atas layar kira-kira setinggi mata.',
    },
    {
      key: 'light',
      label: 'Cahaya di wajah',
      ok: face >= 0.25,
      value: `${Math.round(face * 100)}%`,
      tip: face < 0.25 ? 'Wajahmu kegelapan, layar jadi terasa silau. Nyalain lampu, paling bagus dari samping.' : 'Cukup terang.',
    },
    {
      key: 'backlight',
      label: 'Cahaya dari belakang',
      ok: room - face <= 0.2,
      value: room - face > 0.2 ? 'ada' : 'nggak ada',
      tip:
        room - face > 0.2
          ? 'Ada yang lebih terang di belakangmu, mungkin jendela. Putar meja biar cahayanya dari samping.'
          : 'Nggak ada silau dari belakang.',
    },
  ];
  return { distanceCm: dist, checks, score: Math.round((100 * checks.filter((c) => c.ok).length) / checks.length) };
}
export type SetupReport = ReturnType<typeof setupReport>;

// head/torso: 0 = calibrated upright pose, 1 = the figure's forward limit.
// side/tilt: -1..1, positive toward the user's right (the right of a mirror image).
export type Posture = { head: number; torso: number; side: number; tilt: number };
export const UPRIGHT: Posture = { head: 0, torso: 0, side: 0, tilt: 0 };

export type Sensitivity = 'gentle' | 'balanced' | 'strict';
// drift: share of the range that counts as leaning; riseS: seconds of sustained lean to full glow;
// lowBlink: blinks per minute below which eye strain builds.
export const SENSITIVITY: Record<Sensitivity, { drift: number; riseS: number; lowBlink: number }> = {
  gentle: { drift: 0.45, riseS: 16, lowBlink: 8 },
  balanced: { drift: 0.35, riseS: 10, lowBlink: 10 },
  strict: { drift: 0.25, riseS: 6, lowBlink: 12 },
};

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const clamp1 = (x: number) => Math.min(1, Math.max(-1, x));
// Shrinks |x| by `dead` so small wobble reads as zero, keeping the sign.
const deadZone = (x: number, dead: number) => Math.sign(x) * Math.max(0, Math.abs(x) - dead);

export function median(xs: number[]): number {
  const s = [...xs].sort((a, b) => a - b);
  const mid = s.length >> 1;
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

export function makeBaseline(samples: FaceSample[]): Baseline {
  const m = (f: (s: FaceSample) => number) => median(samples.map(f));
  const seen = samples.flatMap((s) => (s.shoulders ? [s.shoulders] : []));
  return {
    pitch: m((s) => s.pitch),
    roll: m((s) => s.roll),
    iod: m((s) => s.iod),
    cx: m((s) => s.cx),
    noseY: m((s) => s.noseY),
    // Like the side camera's hip: the shoulders only get a baseline if they were in view for most of the calibration.
    shoulders: seen.length * 2 >= samples.length ? { y: median(seen.map((s) => s.y)), w: median(seen.map((s) => s.w)) } : null,
  };
}

/** Side-camera sample, in degrees: 0 = vertical, positive = toward the screen the user faces. */
export type ProfileSample = {
  neck: number; // shoulder-to-ear line against vertical (forward head posture)
  trunk: number | null; // hip-to-shoulder line against vertical (slouch or lean); null when a desk hides the hip
  shoulderY: number; // px from the top of the frame
  neckLen: number; // ear to shoulder, px; the ruler for how far the shoulder drops
};
export type ProfileBaseline = ProfileSample;
type Point = { x: number; y: number };

/** Neck and trunk angles from the body side facing the camera, pixel coordinates with y down. */
export function profileAngles(ear: Point, shoulder: Point, hip: Point | null, nose: Point): ProfileSample {
  // Works for a camera on either side: forward is whichever way the nose points from the ear.
  const facing = nose.x >= ear.x ? 1 : -1;
  const deg = (dx: number, dy: number) => (Math.atan2(dx, dy) * 180) / Math.PI;
  return {
    neck: deg(facing * (ear.x - shoulder.x), shoulder.y - ear.y),
    trunk: hip && deg(facing * (shoulder.x - hip.x), hip.y - shoulder.y),
    shoulderY: shoulder.y,
    neckLen: Math.hypot(ear.x - shoulder.x, ear.y - shoulder.y),
  };
}

export function makeProfileBaseline(samples: ProfileSample[]): ProfileBaseline {
  const trunks = samples.map((s) => s.trunk).filter((t) => t !== null);
  // The back only gets a baseline if the hip was in view for most of the calibration.
  return {
    neck: median(samples.map((s) => s.neck)),
    trunk: trunks.length * 2 >= samples.length ? median(trunks) : null,
    shoulderY: median(samples.map((s) => s.shoulderY)),
    neckLen: median(samples.map((s) => s.neckLen)),
  };
}

/**
 * Side view sees forward lean directly but not sideways lean, so side and tilt stay 0. The back is the trunk angle
 * when the hip is in view, and in any case how far the shoulder sank: a back that rounds under a level head shortens
 * the trunk, which the neck angle never shows.
 */
export function postureFromProfile(s: ProfileSample, b: ProfileBaseline): Posture {
  const angle = s.trunk === null || b.trunk === null ? 0 : (s.trunk - b.trunk - 2) / 18;
  const sink = ((s.shoulderY - b.shoulderY) / b.neckLen - 0.1) / 0.4;
  return { head: clamp01((s.neck - b.neck - 3) / 21), torso: clamp01(Math.max(angle, sink)), side: 0, tilt: 0 };
}

/** Which way the posture has moved most: forward, sideways, or a head tilt. */
export function dominant(p: Posture) {
  const forward = Math.max(p.head, p.torso);
  const side = Math.abs(p.side);
  const tilt = Math.abs(p.tilt);
  if (forward >= side && forward >= tilt) return { kind: 'forward' as const };
  return side >= tilt ? { kind: 'side' as const, dir: sideWord(p.side) } : { kind: 'tilt' as const, dir: sideWord(p.tilt) };
}

/** Largest deviation of any axis, 0..1. */
export const driftOf = (p: Posture) => Math.max(p.head, p.torso, Math.abs(p.side), Math.abs(p.tilt));

export function postureFrom(s: FaceSample, b: Baseline): Posture {
  // The face model's pitch grows as the head nods down, wherever the camera sits, so looking up never counts.
  const pitch = Math.max(0, s.pitch - b.pitch - 4) / 18;
  // Leaning toward the screen makes the face larger in frame.
  const lean = (s.iod / b.iod - 1) / 0.25;
  // The back is read from the shoulders, which sink as it rounds even when the head stays level. Without them the
  // face's drop stands in, in eye-widths so it is distance independent.
  const torso =
    s.shoulders && b.shoulders ? ((s.shoulders.y - b.shoulders.y) / b.shoulders.w - 0.02) / 0.2 : (s.noseY - b.noseY) / b.iod;
  // The camera sees the user un-mirrored: leaning to their right moves the face left in the frame,
  // and tipping the head toward the right shoulder turns the eye line anticlockwise (negative).
  const shift = (s.cx - b.cx) / b.iod;
  return {
    head: clamp01(pitch + Math.max(0, lean)),
    torso: clamp01(torso),
    side: clamp1(-deadZone(shift, 0.12) / 0.8),
    tilt: clamp1(-deadZone(s.roll - b.roll, 3) / 20),
  };
}

// Exponential smoothing with a time constant, so the result does not depend on frame rate.
export const ema = (prev: number, next: number, dt: number, tau: number) =>
  prev + (next - prev) * (1 - Math.exp(-dt / tau));

// Strain builds only while a condition holds and drains when it stops, which debounces glances.
export const stepStrain = (strain: number, active: boolean, dt: number, riseS: number, fallS: number) =>
  clamp01(active ? strain + dt / riseS : strain - dt / fallS);

// Glow stays dark for the first 30% of strain so short lapses never light the edge.
export const glowFrom = (strain: number) => clamp01((strain - 0.3) / 0.7);

export class BlinkCounter {
  private closed = false;
  private closedAt = 0;
  private times: number[] = [];
  private startedAt: number;
  total = 0;

  constructor(startedAt: number) {
    this.startedAt = startedAt;
  }

  /** Feed one frame; returns true when a blink completes. */
  push(t: number, score: number): boolean {
    if (!this.closed && score > 0.5) {
      this.closed = true;
      this.closedAt = t;
    } else if (this.closed && score < 0.3) {
      this.closed = false;
      // Longer closures are rests or looking down, not blinks.
      if (t - this.closedAt < 600) {
        this.times.push(t);
        this.total++;
        return true;
      }
    }
    return false;
  }

  /** Blinks per minute over the last 60 s, or null until 20 s of data exist. */
  rate(now: number): number | null {
    this.times = this.times.filter((x) => now - x < 60_000);
    const span = Math.min(60_000, now - this.startedAt);
    return span < 20_000 ? null : (this.times.length * 60_000) / span;
  }
}

export type NightStage = 'day' | 'wind-down' | 'late';

/** Warm-shift level and guidance stage from minutes-since-midnight and a bedtime. */
export function nightState(nowMin: number, bedMin: number) {
  // Signed minutes relative to bedtime, wrapped into [-12h, +12h).
  const d = ((((nowMin - bedMin + 720) % 1440) + 1440) % 1440) - 720;
  const awake = d < 480; // after 8 h past bedtime it is morning again
  const level = awake ? clamp01((d + 120) / 90) : 0;
  const stage: NightStage = !awake || d < -60 ? 'day' : d < 0 ? 'wind-down' : 'late';
  return { level, stage, minutesToBed: -d };
}
