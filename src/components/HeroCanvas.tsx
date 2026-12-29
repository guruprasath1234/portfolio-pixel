"use client";

import { useEffect, useRef } from "react";
import { HERO_SIGNS, type HeroSign } from "@/data/portfolio";

interface SignState extends HeroSign {
  x: number;
}

interface HeroCanvasProps {
  night: boolean;
  onNearSignChange: (sign: HeroSign) => void;
  controlRef: React.MutableRefObject<{
    setHeld: (dir: number) => void;
    nudge: (dir: number) => void;
  } | null>;
}

const PIXEL_FONT: Record<string, string> = {
  A: "25755",
  B: "65656",
  C: "34443",
  D: "65556",
  E: "74647",
  F: "74644",
  G: "34553",
  H: "55755",
  I: "72227",
  J: "11152",
  K: "55655",
  L: "44447",
  M: "57755",
  N: "65555",
  O: "25552",
  P: "65644",
  R: "65655",
  S: "34216",
  T: "72222",
  U: "55557",
  V: "55552",
  Y: "55222",
};

const FLOWER_COLORS = [
  "#ff4d6d",
  "#ffb703",
  "#b86bff",
  "#ff8fb1",
  "#ffffff",
  "#ff7b00",
];

// Head sprite from Guruprasath's photo, 32x38 pixels
const HEAD_SPRITE_SRC =
  "data:image/png;base64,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";

export function HeroCanvas({
  night,
  onNearSignChange,
  controlRef,
}: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nightRef = useRef(night);
  const onNearRef = useRef(onNearSignChange);

  useEffect(() => {
    nightRef.current = night;
  }, [night]);

  useEffect(() => {
    onNearRef.current = onNearSignChange;
  }, [onNearSignChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const g = canvas.getContext("2d");
    if (!g) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const signs: SignState[] = HERO_SIGNS.map((s) => ({ ...s, x: 0 }));

    let W = 320;
    let H = 200;
    let gy = 168;
    let x = 20;
    let target: number | null = null;
    let held = 0;
    let t = 0;
    let walking = false;
    let goOpen: string | null = null;
    let near: SignState = signs[0];
    let animId = 0;

    const R = (a: number, b: number, w: number, h: number, f: string) => {
      g.fillStyle = f;
      g.fillRect(a | 0, b | 0, w, h);
    };

    const clamp = (v: number) => Math.max(8, Math.min(W - 8, v));

    const text = (s: string, cx: number, y: number, f: string) => {
      let px = Math.round(cx - (s.length * 4 - 1) / 2);
      for (const ch of s) {
        const m = PIXEL_FONT[ch];
        if (m) {
          for (let r = 0; r < 5; r++) {
            for (let k = 0; k < 3; k++) {
              if (+m[r] & (4 >> k)) R(px + k, y + r, 1, 1, f);
            }
          }
        }
        px += 4;
      }
    };

    const head = new Image();
    head.onload = () => draw();
    head.src = HEAD_SPRITE_SRC;

    const person = () => {
      const px = Math.round(x);
      const f = gy + 10;
      const s = walking ? (t >> 3) % 2 : -1;
      const O = "#1b1833";
      const W1 = "#fbf8ee";
      const W2 = "#d9d5c8";
      const SK = "#a9693f";

      R(px - 10, f, 21, 2, "rgba(27,24,51,.3)");
      const lift = [s === 0 ? 2 : 0, s === 1 ? 2 : 0];
      [
        [-6, lift[0]],
        [1, lift[1]],
      ].forEach(([dx, u]) => {
        R(px + dx, f - 10, 6, 9 - u, O);
        R(px + dx + 1, f - 10, 4, 8 - u, "#2f3f73");
        R(px + dx, f - 2 - u, 6, 2, "#14101f");
      });
      for (const dx of [-12, 8]) {
        R(px + dx, f - 24, 5, 14, O);
        R(px + dx + 1, f - 23, 3, 5, W1);
        R(px + dx + 1, f - 18, 3, 7, SK);
      }
      R(px - 9, f - 26, 19, 17, O);
      R(px - 8, f - 25, 17, 15, W1);
      for (let k = -6; k < 9; k += 3) R(px + k, f - 21, 1, 11, W2);
      R(px - 3, f - 27, 7, 3, SK);
      R(px - 5, f - 25, 4, 2, W2);
      R(px + 2, f - 25, 4, 2, W2);
      R(px, f - 23, 1, 6, "#8a8798");
      if (head.complete) g.drawImage(head, px - 16, f - 62 + (s === 1 ? 1 : 0));
    };

    const hill = (cx: number, top: number, half: number, f: string) => {
      for (let y = top; y < gy + 2; y += 2) {
        const w = Math.min(half, (y - top) * 1.6 + 4);
        R(cx - w, y, w * 2, 2, f);
      }
    };

    const balloon = (a: number, y: number, f: string, f2: string) => {
      R(a + 2, y, 8, 2, f);
      R(a, y + 2, 12, 8, f);
      R(a + 2, y + 10, 8, 2, f);
      R(a + 4, y + 12, 4, 2, f);
      R(a + 4, y, 4, 14, f2);
      R(a + 4, y + 14, 1, 3, "#1b1833");
      R(a + 7, y + 14, 1, 3, "#1b1833");
      R(a + 4, y + 17, 4, 3, "#8a5a32");
    };

    const draw = () => {
      const isNight = nightRef.current;
      const sky = isNight
        ? ["#120f30", "#1d1650", "#2f1f6b", "#4b2a7d", "#74358a", "#a8467f"]
        : ["#4aa8f0", "#6cc4f5", "#9bdcf2", "#c9ecd9", "#ffe2a8", "#ffb6a0"];
      const bh = Math.ceil(gy / 6);
      sky.forEach((f, i) => R(0, i * bh, W, bh, f));

      const bob = still ? 0 : Math.round(Math.sin(t / 40) * 2);
      const mid = gy - 95;

      if (isNight) {
        for (let i = 0; i < 110; i++) {
          if (still || (i + (t >> 5)) % 9) {
            R(
              (i * 73) % W,
              (i * 37) % Math.max(60, gy - 70),
              1,
              1,
              ["#fff4e0", "#ffd166", "#8ee3ff", "#ff9ecb"][i % 4]
            );
          }
        }
        R(W - 34, 34, 12, 12, "#fff4e0");
        R(W - 30, 32, 11, 11, sky[1]);
      } else {
        R(W - 36, 34, 16, 12, "#ffd23f");
        R(W - 34, 32, 12, 16, "#ffd23f");
        for (const [a, y] of [
          [0.08, 0.22],
          [0.45, 0.12],
          [0.72, 0.4],
        ]) {
          const cx = ((a * W + (still ? 0 : t / 14)) % (W + 40)) - 30;
          R(cx, gy * y, 26, 5, "#fff");
          R(cx + 6, gy * y - 4, 12, 4, "#fff");
        }
      }

      balloon(Math.round(W * 0.06), mid - 12 + bob, "#ff4d6d", "#ffc857");
      balloon(Math.round(W * 0.86), mid - 30 - bob, "#8b5cf6", "#4ce0c3");

      hill(W * 0.55, gy - 58, W * 0.4, isNight ? "#4a2f78" : "#8d7ad8");
      const hx = Math.round(W * 0.16);
      const ht = gy - 48;
      hill(hx, ht, 90, isNight ? "#1f5a66" : "#2fa59a");
      hill(W * 0.38, gy - 30, 70, isNight ? "#2a6b4a" : "#79c95a");

      R(hx - 6, ht - 8, 13, 9, "#fff0cf");
      R(hx - 3, ht - 13, 7, 5, "#e8622c");
      R(hx - 1, ht - 17, 3, 4, "#d6336c");
      R(hx, ht - 19, 1, 2, "#ffd23f");
      R(hx - 1, ht - 4, 3, 5, "#5a3b2e");

      const buildings: [number, number, number, string][] = [
        [94, 40, 14, "#ff7a8a"],
        [78, 56, 12, "#ffb347"],
        [64, 34, 18, "#8b7cf6"],
        [44, 48, 14, "#35c2b0"],
        [28, 28, 12, "#f062c0"],
        [14, 42, 14, "#4d8dff"],
      ];
      buildings.forEach(([off, h, w, f]) => {
        const a = W - off;
        const y = gy - h;
        R(a, y, w, h, f);
        R(a, y, w, 3, "#1b1833");
        for (let wy = y + 6; wy < gy - 4; wy += 7) {
          for (let wx = a + 2; wx < a + w - 2; wx += 5) {
            R(
              wx,
              wy,
              2,
              3,
              isNight
                ? (wx + wy) % 3
                  ? "#ffe66d"
                  : "#3a2f6b"
                : "#fff4e0"
            );
          }
        }
      });

      R(0, gy, W, H - gy, isNight ? "#1f5238" : "#43a85a");
      R(0, gy + 8, W, 10, isNight ? "#7a4f45" : "#f0b46c");

      for (let i = 0; i * 4 < W; i++) {
        const a = i * 4;
        const y = gy + 20 + ((i * 7) % 11);
        R(a + 1, y + 2, 1, 4, "#1f5c38");
        R(a, y, 3, 3, FLOWER_COLORS[i % 6]);
        R(a + 1, y + 1, 1, 1, "#ffe66d");
      }

      text("HOSUR", 14, gy + 11, isNight ? "#fff4e0" : "#1b1833");
      text("BANGALORE", W - 21, gy + 11, isNight ? "#fff4e0" : "#1b1833");

      for (const s of signs) {
        const on = s === near;
        const w = s.name.length * 4 + 5;
        const top = gy - 28;
        R(s.x - 1, top + 11, 3, gy + 4 - top - 11, "#5a3b2e");
        R(s.x - w / 2 - 1, top - 1, w + 2, 13, "#1b1833");
        R(s.x - w / 2, top, w, 11, on ? "#fff4e0" : s.color);
        text(s.name.toUpperCase(), s.x, top + 3, "#1b1833");
        if (on) {
          const b = still ? 0 : (t >> 4) % 2;
          R(s.x - 2, top - 8 + b, 5, 2, s.color);
          R(s.x - 1, top - 6 + b, 3, 2, s.color);
          R(s.x, top - 4 + b, 1, 1, s.color);
        }
      }

      person();
    };

    const update = () => {
      const n = signs.reduce((a, b) =>
        Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a
      );
      if (n !== near) {
        near = n;
        onNearRef.current({ name: n.name, id: n.id, color: n.color });
      }
    };

    const size = () => {
      const r = canvas.getBoundingClientRect();
      const S = r.width < 700 ? 2 : 4;
      const old = W;
      W = Math.round(r.width / S) || 320;
      H = Math.round(r.height / S) || 200;
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }
      gy = H - 34;
      x = clamp((x * W) / old);
      target = null;
      const startX = Math.max(34, W * 0.2);
      signs.forEach((s, i) => {
        s.x = Math.round(startX + ((W - startX) * (i + 0.5)) / 4);
      });
      update();
    };

    const go = (id: string) => {
      document.getElementById(id)?.scrollIntoView();
    };

    const step = () => {
      let v = held;
      if (target !== null) {
        const d = target - x;
        if (Math.abs(d) < 1.5) {
          x = target;
          target = null;
          if (goOpen) {
            go(goOpen);
            goOpen = null;
          }
        } else {
          v = Math.sign(d);
        }
      }
      walking = !!v;
      if (v) {
        x = clamp(x + v * 1.3);
        update();
      }
    };

    const loop = () => {
      t++;
      step();
      draw();
      animId = requestAnimationFrame(loop);
    };

    controlRef.current = {
      setHeld: (dir: number) => {
        target = null;
        held = dir;
      },
      nudge: (dir: number) => {
        target = clamp(x + dir * 60);
      },
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const r = canvas.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      e.preventDefault();
      target = null;
      held = e.key === "ArrowLeft" ? -1 : 1;
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key.startsWith("Arrow")) held = 0;
    };

    const onBlur = () => {
      held = 0;
    };

    const onCanvasClick = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      const mx = ((e.clientX - r.left) * W) / r.width;
      const my = ((e.clientY - r.top) * H) / r.height;
      const s = signs.find(
        (sign) => Math.abs(sign.x - mx) < 22 && my > gy - 40 && my < gy + 6
      );
      target = s ? s.x : clamp(mx);
      goOpen = s ? s.id : null;
      if (still) {
        x = target;
        target = null;
        update();
        draw();
        if (goOpen) {
          go(goOpen);
          goOpen = null;
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    canvas.addEventListener("click", onCanvasClick);

    const observer = new ResizeObserver(() => {
      size();
      draw();
    });
    observer.observe(canvas);

    size();
    x = W < 250 ? 16 : 30;
    draw();
    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
      canvas.removeEventListener("click", onCanvasClick);
      controlRef.current = null;
    };
  }, [controlRef]);

  return (
    <canvas
      ref={canvasRef}
      id="c"
      tabIndex={0}
      role="img"
      aria-label="A pixel character walking from Hosur to Bangalore past signs for each section. Use left and right arrow keys."
    />
  );
}
