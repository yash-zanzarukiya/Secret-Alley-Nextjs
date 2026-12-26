"use client";

import { useEffect, useRef } from "react";

export type BubbleMotion = "auto" | "full" | "reduced";

interface SecretBubbleProps {
  size?: number;
  dark?: boolean | "auto";
  motion?: BubbleMotion;
  privacySelector?: string;
  className?: string;
}

interface SpringState {
  p: number;
  v: number;
}

interface BubbleState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  yaw: number;
  pitch: number;
  roll: number;
  tail: number;
  sx: number;
  sy: number;
  blink: number;
  left: number;
  right: number;
  near: number;
  joy: number;
  shock: number;
  sleep: number;
  cover: number;
  question: number;
  look: number;
  t: number;
  side: number;
  dragging: boolean;
  still: boolean;
  hearts: number;
  laugh: boolean;
}

interface DragState {
  mx: number;
  my: number;
  sx: number;
  sy: number;
  prev: number;
  time: number;
  vx: number;
  moved: boolean;
}

interface BubbleController {
  greet: () => void;
  reduced: () => boolean;
  setMotion: (value: BubbleMotion) => void;
  setDark: (value: boolean) => void;
  destroy: () => void;
}

function readDocumentDark(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("dark");
}

// Put this stage directly above the headline. It takes the full available width.
export default function SecretBubble({
  size = 132,
  dark = "auto",
  motion = "auto",
  privacySelector = "[data-secret]",
  className = "",
}: SecretBubbleProps) {
  const host = useRef<HTMLDivElement | null>(null);
  const pet = useRef<BubbleController | null>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const initialDark = dark === "auto" ? readDocumentDark() : dark;
    const controller = mountBubble(el, {
      size,
      dark: initialDark,
      motion,
      privacySelector,
    });
    pet.current = controller;

    let observer: MutationObserver | null = null;
    if (dark === "auto") {
      observer = new MutationObserver(() => {
        pet.current?.setDark(readDocumentDark());
      });
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });
    }

    return () => {
      observer?.disconnect();
      controller.destroy();
      pet.current = null;
    };
  }, [size, privacySelector, dark, motion]);

  useEffect(() => {
    if (dark !== "auto") {
      pet.current?.setDark(dark);
    }
  }, [dark]);

  useEffect(() => {
    pet.current?.setMotion(motion);
  }, [motion]);

  return (
    <div
      ref={host}
      className={className}
      style={{
        position: "relative",
        width: "100%",
        height: size * 1.76,
        flex: "none",
      }}
    />
  );
}

// Secret Alley v3: an interactive speech bubble with spring physics.
// Simulation in CSS pixels, angles in radians, time in seconds.
function createActor() {
  const { min, max, sin, abs, hypot, PI, exp } = Math;
  const clamp = (x: number, lo = 0, hi = 1) => min(hi, max(lo, x));
  const ease = (x: number) => {
    const c = clamp(x);
    return c * c * (3 - 2 * c);
  };
  const pulse = (t: number, inTime: number, hold: number, end: number) =>
    ease(t / inTime) * (1 - ease((t - hold) / (end - hold)));

  const keys = [
    "x",
    "y",
    "yaw",
    "pitch",
    "roll",
    "tail",
    "near",
    "peek",
    "joy",
    "sleep",
    "shock",
    "press",
    "left",
    "right",
    "look",
    "wonder",
  ] as const;

  const springs = {} as Record<(typeof keys)[number], SpringState>;
  for (const k of keys) springs[k] = { p: 0, v: 0 };

  const {
    x,
    y,
    yaw,
    pitch,
    roll,
    tail,
    near,
    peek,
    joy,
    sleep,
    shock,
    press,
    left,
    right,
    look,
    wonder,
  } = springs;

  let t = 0;
  let mx = 0;
  let my = 0;
  let seen = false;
  let last = -100;
  let gone = 0;
  let drag: DragState | null = null;
  let privacy = false;
  let blinkAt = 1.98;
  let double = false;
  let quiet = 0;
  let pet = -20;
  let tap = -20;
  let wake = -20;
  let fling = -20;
  let nextTickle = 0;
  let touches = 0;
  let side = 1;
  let still = false;
  let stroke = 0;
  let blindUntil = 0;
  let surprise = -20;
  let lastStep = -1;
  let aimX = 0;
  let aimY = 0;
  let seed = 1631;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  let size = 144;
  let limit = 0;
  let maxY = 0;
  let minY = 0;
  let state: BubbleState = {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    yaw: 0,
    pitch: 0,
    roll: 0,
    tail: 0,
    sx: 1,
    sy: 1,
    blink: 0,
    left: 0,
    right: 0,
    near: 0,
    joy: 0,
    shock: 0,
    sleep: 0,
    cover: 0,
    question: 0,
    look: 0,
    t: 0,
    side: 1,
    dragging: false,
    still: false,
    hearts: -1,
    laugh: false,
  };

  function resize(d: number, room: number) {
    size = d;
    limit = max(0, room - d * 0.61);
    minY = -d * 0.32;
    maxY = d * 0.19;
  }

  function point(a: number, b: number, touch = false) {
    if (!Number.isFinite(a) || !Number.isFinite(b)) return;
    if (!seen || t - last > 5) {
      wake = t;
      lastStep = -1;
      blinkAt = t + 1.4 + random() * 1.6;
    }
    const delta = hypot(a - mx, b - my);
    const lapse = t - last;
    const dist = hypot(a - x.p, b - y.p) / size;
    if (
      !privacy &&
      !still &&
      seen &&
      lapse > 0 &&
      lapse < 0.12 &&
      !drag &&
      dist < 0.68 &&
      delta / lapse > 2000 &&
      t - surprise > 1.5
    ) {
      surprise = t;
    }
    if (!privacy && !still && seen && !drag && dist < 0.53 && lapse < 0.15 && delta < size * 0.5) {
      stroke += delta / size;
      if (stroke > 1.55 && t > nextTickle) {
        pet = t;
        stroke = 0;
        nextTickle = t + 0.82;
      }
    }
    mx = a;
    my = b;
    seen = true;
    last = t;
    quiet = touch ? 1.5 : 4.8;
    if (drag) {
      if (hypot(a - drag.mx, b - drag.my) > 5) drag.moved = true;
      if (drag.moved && t > drag.time) {
        drag.vx = clamp((a - drag.prev) / (t - drag.time), -1900, 1900);
        drag.prev = a;
        drag.time = t;
      }
    }
  }

  function down(a: number, b: number) {
    if (still) return;
    point(a, b);
    drag = { mx: a, my: b, sx: x.p, sy: y.p, prev: a, time: t, vx: 0, moved: false };
  }

  function up(cancel = false) {
    if (!drag) return;
    if (drag.moved && !cancel) {
      x.v = clamp(0.32 * x.v + 0.65 * drag.vx * exp(-12 * (t - drag.time)), -1450, 1450);
      y.v = -size * 1.8;
      fling = t;
    }
    const click = !cancel && !drag.moved;
    drag = null;
    if (click) greet();
  }

  function greet() {
    if (privacy) return;
    touches = t - tap < 1.2 ? touches + 1 : 1;
    tap = t;
    side = mx >= x.p ? 1 : -1;
    if (!seen) {
      gone = t;
      aimX = 0;
      aimY = 0;
      lastStep = -1;
    }
  }

  function leave() {
    if (seen) {
      gone = t;
      side = mx >= 0 ? 1 : -1;
      seen = false;
      lastStep = -1;
    }
  }

  function hide(h: boolean) {
    if (privacy === h) return;
    privacy = h;
    if (h) {
      drag = null;
      tap = -20;
      pet = -20;
      stroke = 0;
    } else {
      gone = t;
      wake = t;
      blindUntil = t;
      lastStep = -1;
    }
  }

  function step(dt: number) {
    t += dt;
    const spring = (s: SpringState, target: number, f: number, damping = 0.76) => {
      if (still) {
        s.p = target;
        s.v = 0;
        return;
      }
      s.v += (f * f * (target - s.p) - 2 * damping * f * s.v) * dt;
      s.p += s.v * dt;
    };

    const age = t - last;
    if (seen && age > quiet && !drag) leave();
    const idle = t - gone;
    const waiting = !seen && !privacy;
    const mode = waiting
      ? idle < 0.62
        ? 0
        : idle < 1.65
          ? 1
          : idle < 2.6
            ? 2
            : idle < 3.2
              ? 3
              : idle < 4.6
                ? 4
                : idle < 6.4
                  ? 5
                  : idle < 8
                    ? 6
                    : 7
      : -1;

    if (mode !== lastStep) {
      lastStep = mode;
      if (mode >= 1) {
        const glance = [
          [0, 0],
          [0.49 * side, -0.2],
          [-0.59 * side, 0.04],
          [-0.27 * side, 0.23],
          [0, -0.05],
          [0.16, 0.53],
          [-0.27, -0.12],
          [0, 0.26],
        ][mode];
        aimX = glance[0];
        aimY = glance[1];
        if (mode === 2 || mode === 5) blinkAt = t;
      }
    }

    if (t > blinkAt + 0.155) {
      double = !double && random() < 0.19;
      blinkAt = t + (double ? 0.085 : 2.15 + random() * 2.55);
    }

    stroke *= exp(-dt * 1.6);
    const d = Boolean(drag?.moved);
    const hand = Boolean(drag);
    const w = privacy || still ? 0 : pulse(t - wake, 0.06, 0.2, 0.52);
    const caught = privacy || still ? 0 : pulse(t - surprise, 0.045, 0.13, 0.48);
    const toss = still ? 0 : pulse(t - fling, 0.02, 0.17, 0.66);
    const tapTime = t - tap;
    const loved = clamp(max(pulse(tapTime, 0.07, 0.57, 0.93), pulse(t - pet, 0.1, 0.6, 1.02)));
    const close = seen ? 1 - ease((hypot(mx - x.p, my - y.p) / size - 0.26) / 0.58) : 0;
    const confused = waiting && mode === 2 && last >= 0 && !still;
    const sleepNow = waiting && mode === 7 && !still;
    const playful = seen && age > 0.72 && age < 3.1 && !drag;
    const range = limit * 0.92;
    const following = seen;
    const idleMove = still ? 0 : sin(2.55 * t) + 0.26 * sin(4.9 * t + 0.8);
    const bob = idleMove * (privacy ? 0.014 : sleepNow ? 0.019 : 0.034) * size;
    const hop = still ? 0 : sin(PI * clamp((tapTime - 0.07) / 0.42));
    const pop = still ? 0 : sin(PI * clamp((t - wake) / 0.41));
    const recoil = still ? 0 : sin(PI * clamp((t - surprise) / 0.31));
    const squish = still
      ? 0
      : sin(PI * clamp(tapTime / 0.105)) + 0.75 * sin(PI * clamp((tapTime - 0.5) / 0.14));
    const roam = still || privacy ? 0 : waiting && mode > 0 ? aimX * size * 0.38 : 0;
    let tx = following ? clamp(mx * 0.84, -range, range) : roam;
    let ty = following ? clamp(my * 0.55, minY, size * 0.15) : sleepNow ? size * 0.12 : 0;

    if (drag) {
      tx = drag.sx + mx - drag.mx;
      ty = drag.sy + my - drag.my;
    }
    if (!hand && t - fling < 0.95) {
      tx *= ease((t - fling - 0.48) / 0.47);
      ty *= 0.2;
    }
    if (privacy && !following) {
      tx = 0;
      ty = size * 0.038;
    }
    if (still) {
      tx = 0;
      ty = 0;
    }

    const distance = hypot(mx - x.p, my - y.p);
    const accel = clamp(distance / 450);
    spring(
      x,
      clamp(tx, -limit, limit),
      hand ? 44 : following ? 21 + 4 * accel : 10,
      hand ? 0.95 : t - fling < 0.9 ? 0.57 : 0.84
    );
    spring(y, clamp(ty, minY, maxY), hand ? 44 : 21, hand ? 0.95 : 0.85);
    if (abs(x.p) > limit) {
      x.p = clamp(x.p, -limit, limit);
      x.v *= -0.28;
    }
    y.p = clamp(y.p, minY, maxY);

    const speed = clamp(x.v / (size * 6), -1, 1);
    const v = clamp(y.v / (size * 4), -1, 1);
    if (following) {
      const ax = mx - x.p;
      const ay = my - y.p;
      const depth = hypot(ax, ay, size * 0.34);
      aimX = (0.84 * ax) / depth;
      aimY = (0.68 * ay) / depth;
      if (age < 0.6 && abs(ax) > size * 0.055 && !loved && !privacy) side = ax < 0 ? -1 : 1;
    }

    const rest = (still && !seen) || privacy || t < blindUntil || d;
    const adjust = still ? 0 : 0.014 * sin(4 * t) * sin(2.1 * t);
    const lookWeight = 1 - 0.65 * loved;
    spring(yaw, rest ? 0 : aimX * lookWeight + adjust, 32, 0.83);
    spring(pitch, rest ? (privacy ? 0.045 : 0) : aimY * lookWeight, 31, 0.81);
    spring(near, still || privacy ? 0 : close, 15);
    spring(wonder, Number(confused), 18);
    spring(look, Number(playful), 9);
    spring(press, Number(hand && !d), 25);
    spring(peek, Number(privacy), 20, 0.85);
    spring(joy, loved, 29);
    spring(sleep, Number(sleepNow), 7);
    spring(shock, privacy ? 0 : clamp(w * 0.74 + caught + toss + Number(d)), 25);

    const rollTarget = still
      ? 0
      : speed * 0.188 +
        yaw.p * 0.09 +
        0.21 * near.p * side +
        0.22 * look.p * side -
        0.26 * wonder.p * side +
        0.115 * sleep.p -
        0.115 * peek.p +
        0.028 * sin(t * 1.85) -
        0.21 * hop * side +
        0.12 * recoil +
        joy.p * 0.061 * sin(22 * t);
    spring(roll, rollTarget, 17, 0.64);
    spring(tail, -speed * 17 + v * 6 + sin(t * 3.4) * 1.9 + hop * 8, 14, 0.49);

    const wink = following && !d && !privacy && !still && !loved && age < 2.3 && abs(speed) < 0.24;
    const eyeTarget = (s: number) => {
      const a = ((mx - x.p) / size) * 100 - 31 * yaw.p;
      const b = ((my - y.p) / size) * 100 - 27 * pitch.p + 3;
      return wink && s * a > 4 ? 1 - ease((hypot(a - s * 14, b) - 5) / 7) : 0;
    };
    spring(left, eyeTarget(-1), 34);
    spring(right, eyeTarget(1), 34);

    const blink = still ? 0 : pulse(t - blinkAt, 0.054, 0.073, 0.155);
    const bounce = still
      ? 0
      : 0.12 * squish - 0.064 * hop + 0.12 * press.p + 0.08 * sleep.p - 0.045 * shock.p;
    const zoom = 1 + 0.07 * near.p + 0.035 * joy.p - 0.04 * sleep.p;
    const tickle = touches >= 2 && loved > 0.1 && !still ? 0.035 * sin(tapTime * 33) : 0;
    const lift = still
      ? 0
      : clamp(bob / size - 0.184 * hop - 0.077 * pop - 0.072 * recoil + 0.31 * bounce + tickle, -0.235, 0.085);

    state = {
      x: x.p,
      y: clamp(y.p + size * lift, -size * 0.39, size * 0.165),
      vx: speed,
      vy: v,
      yaw: yaw.p,
      pitch: pitch.p,
      roll: roll.p,
      tail: still ? 0 : tail.p,
      sx: zoom + bounce + 0.096 * abs(speed),
      sy: zoom - bounce - 0.064 * abs(speed),
      blink,
      left: left.p,
      right: right.p,
      near: near.p,
      joy: clamp(joy.p),
      shock: clamp(shock.p),
      sleep: clamp(sleep.p),
      cover: clamp(peek.p),
      question: wonder.p,
      look: look.p,
      t,
      side,
      dragging: d,
      still,
      hearts: still ? -1 : min(tapTime, t - pet),
      laugh: touches >= 2 && tapTime < 1.1,
    };
  }

  function advance(seconds: number, reduced = false) {
    still = reduced;
    const n = max(1, Math.ceil(seconds * 150));
    for (let i = 0; i < n; i++) step(seconds / n);
    return state;
  }

  return { resize, point, leave, down, up, hide, greet, advance };
}

function paintBubble(c: CanvasRenderingContext2D, s: BubbleState, dark = true) {
  const { sin, cos, PI, min, max, abs, sqrt } = Math;
  const clamp = (x: number) => max(0, min(1, x));
  const ink = dark ? "#09090b" : "#fefefe";
  const paper = dark ? "#fff" : "#101012";

  function dot(x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient, opacity = 1) {
    c.save();
    c.globalAlpha *= clamp(opacity);
    c.beginPath();
    c.ellipse(x, y, max(0, rx), max(0, ry), 0, 0, 2 * PI);
    c.fillStyle = fill;
    c.fill();
    c.restore();
  }

  function line(x1: number, y1: number, x2: number, y2: number, w: number, color: string) {
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.lineWidth = w;
    c.strokeStyle = color;
    c.stroke();
  }

  function shade(x: number, y: number, r: number, colors: Array<[number, string]>) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    for (const [p, k] of colors) g.addColorStop(p, k);
    return g;
  }

  function heart(x: number, y: number, scale: number, tilt: number) {
    c.save();
    c.translate(x, y);
    c.rotate(tilt);
    c.scale(scale, scale);
    c.beginPath();
    c.moveTo(0, 5.2);
    c.bezierCurveTo(-11, -2, -4.5, -8.7, 0, -4.5);
    c.bezierCurveTo(4.5, -8.7, 11, -2, 0, 5.2);
    c.fillStyle = paper;
    c.fill();
    c.restore();
  }

  function sparkle(x: number, y: number, r: number) {
    c.save();
    c.translate(x, y);
    c.beginPath();
    c.moveTo(0, -r);
    c.quadraticCurveTo(0.12 * r, -0.12 * r, 0.78 * r, 0);
    c.quadraticCurveTo(0.12 * r, 0.12 * r, 0, r);
    c.quadraticCurveTo(-0.12 * r, 0.12 * r, -0.78 * r, 0);
    c.quadraticCurveTo(-0.12 * r, -0.12 * r, 0, -r);
    c.fillStyle = paper;
    c.fill();
    c.restore();
  }

  c.save();
  c.lineCap = "round";
  c.lineJoin = "round";
  const speed = abs(s.vx);
  if (speed > 0.32) {
    c.save();
    c.globalAlpha = clamp((speed - 0.32) * 0.8);
    const sign = Math.sign(s.vx);
    for (let i = 0; i < 3; i++) {
      const r = [4.1, 2.6, 1.4][i];
      dot(-sign * (56 + i * 13), 6 + i * 2 - s.vy * i * 3, r * 1.45, r, paper, 1 - 0.24 * i);
    }
    c.restore();
  }

  c.save();
  c.rotate(s.roll);
  c.scale(s.sx, s.sy);

  const end = -45 + s.tail * 0.67 + 3 * s.yaw;
  const bottom = 46 + s.tail * 0.14 - 2 * s.yaw;
  c.beginPath();
  c.moveTo(-39.8, 26.1);
  c.bezierCurveTo(-45, 18, -47.6, 10.3, -47.6, -0.8);
  c.bezierCurveTo(-47.6, -26.2, -26.5, -46.2, 0, -46.2);
  c.bezierCurveTo(26.6, -46.2, 47.6, -26.2, 47.6, -0.8);
  c.bezierCurveTo(47.6, 24.6, 26.3, 44, 0, 44);
  c.bezierCurveTo(-7.9, 44, -15, 42.4, -21, 39.4);
  c.bezierCurveTo(-26, 42, end + 8, bottom, end + 3, bottom);
  c.bezierCurveTo(end - 2, bottom, end - 3, bottom - 4, end - 0.6, bottom - 8);
  c.bezierCurveTo(end + 2, bottom - 12, -40.5, 28.3, -39.8, 26.1);
  c.closePath();

  const matte = shade(
    -14 - 5 * s.yaw,
    -25 - 3 * s.pitch,
    78,
    dark
      ? [
          [0, "#fff"],
          [0.44, "#fff"],
          [0.67, "#f8f8fa"],
          [0.8, "#ebebee"],
          [0.91, "#d0d0d6"],
          [1, "#f5f5f5"],
        ]
      : [
          [0, "#363639"],
          [0.43, "#1c1c20"],
          [0.74, "#08080a"],
          [0.91, "#030305"],
          [1, "#242428"],
        ]
  );
  c.fillStyle = matte;
  c.fill();
  c.lineWidth = 0.55;
  c.strokeStyle = dark ? "#fefefe" : "#161617";
  c.stroke();

  const yaw = s.yaw;
  const pitch = s.pitch;
  const happy = s.joy;
  const sleep = s.sleep;
  const awe = s.shock;
  const hide = s.cover;
  const cy = cos(yaw);
  const sy = sin(yaw);
  const cp = cos(pitch);
  const sp = sin(pitch);

  function project(u: number, v: number): [number, number, number] {
    const z = sqrt(max(0, 39 * 39 - u * u - v * v));
    const z1 = cp * z - sp * v;
    return [u * cy + sy * z1 * 0.9, v * cp + z * sp * 0.91, clamp((z1 * cy - u * sy) / 39)];
  }

  function eye(sign: number, wink: number) {
    const u = sign * (14.45 - 1.35 * s.near);
    const [ex, ey, depth] = project(u, -3.2 + sleep * 4);
    c.save();
    c.translate(ex, ey);
    c.rotate(-sign * 0.038 - sp * sy * 0.39);
    const stretch = 0.43 + 0.6 * depth;
    const bigger = 1 + s.near * 0.105 + awe * 0.24 + (sign === s.side ? s.look * 0.1 : -s.look * 0.065);
    const shut = clamp(max(s.blink * (1 - awe), wink, sleep, happy, hide));
    const wide = (6.45 + 0.58 * awe) * stretch * bigger;
    const high = (11.5 - 0.92 * abs(sp)) * (0.81 + 0.19 * depth) * bigger;
    const smile = clamp(happy + wink);
    const h = max(1.09, (1 - shut) * high + shut * 1.65);
    const radius = wide + 2.1 * shut;
    const curve = shut * (3.25 * sleep - 4.4 * smile);
    if (shut > 0.64) {
      c.beginPath();
      c.moveTo(-radius, curve * -0.36);
      c.quadraticCurveTo(0, curve * 1.55, radius, -curve * 0.36);
      c.strokeStyle = ink;
      c.lineWidth = 3.15 + (1 - shut) * 4.8;
      c.stroke();
    } else {
      const g = shade(
        -1,
        -h * 0.55,
        high * 1.9,
        dark
          ? [
              [0, "#313137"],
              [0.41, "#0b0b0e"],
              [0.84, "#050507"],
              [1, "#242427"],
            ]
          : [
              [0, "white"],
              [1, "#f7f7f8"],
            ]
      );
      dot(0, 0, radius, h, g);
      if (dark) {
        dot(-radius * 0.28, -h * 0.47, radius * 0.245, radius * 0.27, "#fff", 0.9 * (1 - shut));
        dot(radius * 0.26, h * 0.49, radius * 0.105, radius * 0.105, "#fff", 0.46 * (1 - shut));
      }
    }
    c.restore();

    const cheeks = clamp(0.55 * s.near + happy + 0.3 * hide);
    if (cheeks > 0) {
      const [a, b] = project(sign * 22.5, 9.2);
      c.save();
      c.globalAlpha = 0.46 * cheeks * clamp(depth * 2);
      for (let i = -1; i <= 1; i++) {
        line(a + i * 2.9 - 1, b + 1.55, a + i * 2.9 + 0.65, b - 1.65, 1.12, ink);
      }
      c.restore();
    }
  }

  eye(-1, s.left);
  eye(1, s.right);

  const [fx, fy] = project(0, 9.35);
  c.save();
  c.translate(fx, fy);
  c.scale(cy, cp);
  c.rotate(-sy * sp * 0.28);
  if (happy > 0.08 || s.near > 0.25) {
    c.globalAlpha = clamp(max(happy, (s.near - 0.25) * 1.12) * (1 - hide) * (1 - awe) * (1 - sleep));
    const r = 3.4 + 2.3 * happy;
    c.beginPath();
    c.moveTo(-r, 0);
    c.quadraticCurveTo(0, 5.6 + 2 * happy, r, 0);
    if (s.laugh) {
      c.quadraticCurveTo(0, 14, -r, 0);
      c.fillStyle = ink;
      c.fill();
    }
    c.lineWidth = 2.02;
    c.strokeStyle = ink;
    c.stroke();
  }
  c.restore();

  if (awe > 0.04) dot(fx, fy, 2.7 * cy * awe, 3.85 * cp * awe, ink, 1 - happy);

  if (hide > 0.002) {
    for (const sign of [-1, 1]) {
      const u = clamp(hide * 1.08 - (sign === 1 ? 0.08 : 0));
      c.save();
      c.translate(sign * (34 - 18 * u), 39 - 39 * u);
      c.rotate(sign * (0.48 - 0.71 * u));
      c.scale(-sign * u, u);
      c.beginPath();
      c.moveTo(-13, 3);
      c.bezierCurveTo(-16, -10, -12, -16, -7.7, -12);
      c.bezierCurveTo(-7.2, -20, 1, -20, 1.3, -13);
      c.bezierCurveTo(4.5, -20, 11, -15, 9.2, -7);
      c.lineTo(8.2, -2.6);
      c.bezierCurveTo(12, -7, 17, -3, 13, 4);
      c.bezierCurveTo(7, 17, -10, 18, -13, 3);
      c.closePath();
      c.shadowColor = "rgba(0,0,0,.17)";
      c.shadowBlur = 6;
      c.shadowOffsetY = 4;
      c.fillStyle = shade(
        -4,
        -12,
        29,
        dark
          ? [
              [0, "white"],
              [0.7, "#fafafa"],
              [1, "#c8c8ce"],
            ]
          : [
              [0, "#303033"],
              [1, "black"],
            ]
      );
      c.fill();
      c.shadowColor = "transparent";
      c.strokeStyle = ink;
      c.lineWidth = 1.97;
      c.stroke();
      c.restore();
    }
  }
  c.restore();

  if (s.question > 0.01) {
    c.save();
    c.translate(51 * s.side, -40);
    c.rotate(0.21 * s.side);
    c.scale(s.question, s.question);
    c.strokeStyle = paper;
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(-5, -6);
    c.bezierCurveTo(-4, -14, 9, -12, 5, -4);
    c.bezierCurveTo(4, -1, 0, -1, 0, 3);
    c.stroke();
    dot(0, 9, 1.8, 1.8, paper);
    c.restore();
  }

  if (sleep > 0.01) {
    for (let i = 0; i < 2; i++) {
      const p = (s.t * 0.53 + i * 0.5) % 1;
      c.save();
      c.globalAlpha = clamp(sleep * sin(PI * p));
      c.translate(39 + p * 20, -28 - p * 38);
      c.scale(0.52 + p * 0.48, 0.52 + p * 0.48);
      c.rotate(0.18 * p);
      line(-5, -5, 5, -5, 2.35, paper);
      line(5, -5, -5, 5, 2.35, paper);
      line(-5, 5, 5, 5, 2.35, paper);
      c.restore();
    }
  }

  if (s.hearts >= 0 && s.hearts < 1.15) {
    for (let i = 0; i < 5; i++) {
      const p = clamp((s.hearts - i * 0.05) / 0.88);
      const life = clamp(p * 6) * clamp((1 - p) * 3);
      if (life === 0) continue;
      const heartSide = (i % 2 ? -1 : 1) * s.side;
      const a = heartSide * (i < 2 ? 44 + 17 * p : 54 + 11 * p);
      const b = -(i < 2 ? 29 + 38 * p : 3 + 32 * p);
      c.save();
      c.globalAlpha = life;
      if (i === 0 || i === 3 || (s.laugh && i === 1)) {
        heart(a, b, life * (i === 0 ? 1.58 : 0.87), heartSide * (0.14 + p * 0.29));
      } else if (i < 4) {
        sparkle(a, b, life * (i === 1 ? 8.5 : 5.5));
      } else {
        dot(-a + heartSide * 25, b - 29, 2 * life, 2 * life, paper);
      }
      c.restore();
    }
  }

  c.restore();
}

function mountBubble(
  stage: HTMLElement,
  options: { size?: number; dark?: boolean; motion?: BubbleMotion; privacySelector?: string } = {}
): BubbleController {
  const actor = createActor();
  const privacySelector = options.privacySelector ?? "[data-secret]";
  const button = document.createElement("button");
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return {
      greet() {},
      reduced: () => false,
      setMotion() {},
      setDark() {},
      destroy() {},
    };
  }

  button.type = "button";
  button.setAttribute("aria-label", "Play with the Secret Alley bubble");
  canvas.setAttribute("aria-hidden", "true");

  Object.assign(button.style, {
    position: "absolute",
    left: "50%",
    top: "56%",
    display: "block",
    margin: "0",
    padding: "0",
    border: "none",
    background: "transparent",
    borderRadius: "50%",
    touchAction: "none",
    overflow: "visible",
    cursor: "grab",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    willChange: "transform",
    outlineOffset: "5px",
  });

  Object.assign(canvas.style, {
    position: "absolute",
    width: "200%",
    height: "200%",
    maxWidth: "none",
    maxHeight: "none",
    left: "-50%",
    top: "-50%",
    pointerEvents: "none",
    display: "block",
  });

  button.appendChild(canvas);
  stage.appendChild(button);

  const events = new AbortController();
  const reduced =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
  let preference: BubbleMotion = options.motion ?? "auto";
  const paused = () => preference === "reduced" || (preference === "auto" && Boolean(reduced?.matches));
  const hasPointer = "PointerEvent" in window;
  const listen = (
    el: EventTarget,
    type: string,
    fn: EventListenerOrEventListenerObject,
    capture = false
  ) => el.addEventListener(type, fn, { signal: events.signal, passive: true, capture });

  let frame = 0;
  let last = 0;
  let visible = true;
  let mouseID: number | null = null;
  let d = 0;
  let cssSize = 0;
  let bounds: DOMRect;
  let dark = options.dark !== false;
  let until = 0;
  let destroyed = false;

  function schedule() {
    if (!destroyed && !frame && visible && !document.hidden) {
      frame = requestAnimationFrame(render);
    }
  }

  function minRoom(rect: DOMRect) {
    const center = rect.left + rect.width / 2;
    return Math.max(0, Math.min(rect.width / 2, center, window.innerWidth - center));
  }

  function measure() {
    bounds = stage.getBoundingClientRect();
    const room = minRoom(bounds);
    cssSize = Math.max(1, Math.min(bounds.height / 1.76, bounds.width * 0.48, Number(options.size) || 240));
    d = Math.min(2.5, window.devicePixelRatio || 1);
    const pixels = Math.ceil(cssSize * 2 * d);
    if (canvas.width !== pixels || canvas.height !== pixels) {
      canvas.width = pixels;
      canvas.height = pixels;
    }
    button.style.width = `${cssSize}px`;
    button.style.height = `${cssSize}px`;
    actor.resize(cssSize, room);
    schedule();
  }

  function render(now: number) {
    frame = 0;
    if (!visible || document.hidden || destroyed || !ctx) return;
    const dt = last ? Math.min(0.065, Math.max(0, (now - last) / 1000)) : 1 / 60;
    last = now;
    const s = actor.advance(dt, paused());
    button.style.transform = `translate3d(${(s.x - cssSize / 2).toFixed(2)}px,${(s.y - cssSize / 2).toFixed(2)}px,0)`;
    const half = canvas.width / 2;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(half / 100, 0, 0, half / 100, half, half);
    paintBubble(ctx, s, dark);
    if (!paused() || now < until) schedule();
  }

  function pointer(e: Event): [number, number] | undefined {
    const pe = e as PointerEvent;
    if (!visible || (pe.isPrimary === false && pe.pointerType !== "mouse")) return;
    if (mouseID !== null && mouseID !== pe.pointerId) return;
    bounds = stage.getBoundingClientRect();
    const px = pe.clientX - (bounds.left + bounds.width / 2);
    const py = pe.clientY - (bounds.top + bounds.height * 0.56);
    actor.point(px, py, pe.pointerType === "touch");
    schedule();
    return [px, py];
  }

  function release(e: Event, cancel: boolean) {
    const pe = e as PointerEvent;
    if (mouseID === null || pe.pointerId !== mouseID) return;
    mouseID = null;
    button.style.cursor = "grab";
    actor.up(cancel);
    schedule();
  }

  function away() {
    mouseID = null;
    button.style.cursor = "grab";
    actor.up(true);
    actor.leave();
  }

  function privacy() {
    const active = document.activeElement;
    actor.hide(Boolean(privacySelector && active && active.matches(privacySelector)));
    schedule();
  }

  function greet() {
    actor.greet();
    until = performance.now() + 1050;
    schedule();
  }

  const moveType = hasPointer ? "pointermove" : "mousemove";
  const downType = hasPointer ? "pointerdown" : "mousedown";
  const upType = hasPointer ? "pointerup" : "mouseup";

  listen(window, moveType, pointer, true);
  listen(window, downType, pointer, true);
  listen(button, downType, (e) => {
    const pe = e as PointerEvent;
    if (pe.button !== 0 || paused()) return;
    const p = pointer(pe);
    if (!p) return;
    mouseID = pe.pointerId;
    if (hasPointer && button.setPointerCapture) {
      try {
        button.setPointerCapture(mouseID);
      } catch {
        // Detached pointer; window listeners still handle release.
      }
    }
    button.style.cursor = "grabbing";
    actor.down(p[0], p[1]);
  });
  listen(window, upType, (e) => release(e, false), true);
  listen(window, "pointercancel", (e) => release(e, true), true);
  listen(button, "lostpointercapture", (e) => release(e, true));
  listen(button, "click", (e) => {
    const me = e as MouseEvent;
    if (!me.detail || paused()) greet();
  });
  listen(document.documentElement, hasPointer ? "pointerleave" : "mouseleave", (e) => {
    const pe = e as PointerEvent;
    if (mouseID === null && pe.pointerType !== "touch" && !pe.relatedTarget) actor.leave();
  });
  listen(window, "blur", away);
  listen(document, "focusin", privacy);
  listen(document, "focusout", () => queueMicrotask(privacy));
  listen(document, "visibilitychange", () => {
    if (document.hidden) away();
    last = 0;
    schedule();
  });
  listen(window, "pageshow", () => {
    last = 0;
    measure();
  });
  listen(window, "resize", measure);
  if (reduced?.addEventListener) {
    listen(reduced, "change", () => {
      away();
      schedule();
    });
  }

  const sizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
  const visibility =
    typeof IntersectionObserver === "undefined"
      ? null
      : new IntersectionObserver((entries) => {
          visible = entries[entries.length - 1].isIntersecting;
          if (visible) {
            last = 0;
            measure();
          } else {
            away();
            cancelAnimationFrame(frame);
            frame = 0;
          }
        });

  measure();
  privacy();
  sizeObserver?.observe(stage);
  visibility?.observe(stage);

  return {
    greet,
    reduced: paused,
    setMotion(value: BubbleMotion) {
      preference = value;
      away();
      last = 0;
      schedule();
    },
    setDark(value: boolean) {
      dark = Boolean(value);
      schedule();
    },
    destroy() {
      destroyed = true;
      events.abort();
      sizeObserver?.disconnect();
      visibility?.disconnect();
      cancelAnimationFrame(frame);
      button.remove();
    },
  };
}
