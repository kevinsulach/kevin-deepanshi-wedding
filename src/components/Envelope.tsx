import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { WEDDING } from "../config";
import { usePrefersReducedMotion } from "../lib/reveal";

/* The opening: two folded paper flaps that meet in the centre, held shut by
   a satin ribbon and a square gold wax seal. Tapping the seal rolls the flaps
   apart, a crimson stage curtain drops behind them, and the curtain rolls
   away to reveal the invitation (the real page). */

type Phase = "sealed" | "opening" | "parting" | "leaving";

type DustSpec = {
  id: number;
  left: number;
  size: number;
  dx: number;
  dy: number;
  rot: number;
  dur: number;
  delay: number;
  o: number;
  color: string;
};

const HEART_COLORS = ["#e52e45", "#bf1a32", "#d4af37", "#f05263", "#c95b6c"];

/* deterministic sparkles so the curtain glitters the same on every open */
const CURTAIN_GLINTS = Array.from({ length: 30 }, (_, i) => ({
  left: ((i * 37.3 + 9) % 96) + 2,
  top: ((i * 61.7 + 13) % 94) + 3,
  size: 2 + ((i * 11) % 5) * 0.85,
  delay: ((i * 17) % 50) / 10,
  dur: 2.4 + ((i * 7) % 30) / 10,
  big: i % 6 === 0,
}));

function makeDust(): DustSpec[] {
  const h = typeof window === "undefined" ? 800 : window.innerHeight;
  return Array.from({ length: 42 }, (_, i) => {
    return {
      id: i,
      left: 6 + Math.random() * 88,
      size: 11 + Math.random() * 10,
      dx: (Math.random() - 0.5) * 180,
      dy: -(h * (0.35 + Math.random() * 0.58)),
      rot: (Math.random() - 0.5) * 90,
      dur: 1.6 + Math.random() * 1.1,
      delay: Math.random() * 0.5,
      o: 0.75 + Math.random() * 0.25,
      color: HEART_COLORS[i % HEART_COLORS.length],
    };
  });
}

/** Embossed floral vine that runs down the outer edge of a flap. */
function VineBorder() {
  const id = "vine" + useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg className="fold-vine" width="52" height="100%" aria-hidden="true">
      <defs>
        <pattern id={id} width="52" height="132" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#c9ae84" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
            {/* winding stem — start and end tangents match so it tiles seamlessly */}
            <path d="M26 0 C40 16.5 40 49.5 26 66 C12 82.5 12 115.5 26 132" />
            {/* tendrils */}
            <path d="M33.5 13 c5 -1 8 2 6.5 5.5 c-1 2.3 -4 1.8 -3.6 -0.4" />
            <path d="M18.5 79 c-5 -1 -8 2 -6.5 5.5 c1 2.3 4 1.8 3.6 -0.4" />
            <g fill="rgba(212,175,55,0.13)">
              {/* leaves */}
              <path d="M36.5 27 C42 21 47.5 20.5 50 14.5 C43.5 15.5 38 19 36.5 27 Z" />
              <path d="M36 41 C42 44.5 46.5 49 49 55.5 C42.5 54.5 37.5 49.5 36 41 Z" />
              <path d="M30 59 C33 54 38 53 41.5 49.5 C41 55 36.5 59.5 30 59 Z" />
              <path d="M15.5 93 C10 87 4.5 86.500 2 80.500 C8.500 81.500 14 85 15.5 93 Z" />
              <path d="M16 107 C10 110.500 5.500 115 3 121.500 C9.500 120.500 14.500 115.500 16 107 Z" />
              <path d="M22 125 C19 120 14 119 10.500 115.500 C11 121 15.500 125.500 22 125 Z" />
              {/* blossoms */}
              <g transform="translate(13 33)">
                {[0, 72, 144, 216, 288].map((a) => (
                  <ellipse key={a} cx="0" cy="-4.6" rx="2.5" ry="3.5" transform={`rotate(${a})`} />
                ))}
                <circle r="1.5" />
              </g>
              <g transform="translate(39 99)">
                {[36, 108, 180, 252, 324].map((a) => (
                  <ellipse key={a} cx="0" cy="-4.6" rx="2.5" ry="3.5" transform={`rotate(${a})`} />
                ))}
                <circle r="1.5" />
              </g>
              {/* buds */}
              <circle cx="46" cy="33" r="1.5" />
              <circle cx="6" cy="99" r="1.5" />
              <circle cx="20" cy="50" r="1.1" />
              <circle cx="32" cy="116" r="1.1" />
            </g>
          </g>
        </pattern>
      </defs>
      <rect width="52" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

function Flap({ side }: { side: "l" | "r" }) {
  return (
    <div className={`fold-flap fold-flap-${side}`} aria-hidden="true">
      <div className="fold-clip">
        <div className="fold-paper">
          <VineBorder />
          <span className="fold-ribbon" />
        </div>
      </div>
      {/* the curl of paper at the moving edge */}
      <div className="fold-mover">
        <span className="fold-roll" />
      </div>
    </div>
  );
}

export default function Envelope({
  onSealTap,
  onDone,
}: {
  /** called the instant the guest taps the seal (safe to start audio) */
  onSealTap: () => void;
  /** called when the opening has fully finished */
  onDone: () => void;
}) {
  const [phase, setPhase] = useState<Phase>("sealed");
  const [dust, setDust] = useState<DustSpec[]>([]);
  const reduced = usePrefersReducedMotion();
  const started = useRef(false);
  const timers = useRef<number[]>([]);

  const open = useCallback(() => {
    if (started.current) return;
    started.current = true;
    onSealTap();
    const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
    if (reduced) {
      setPhase("leaving");
      later(onDone, 600);
      return;
    }
    setPhase("opening");
    later(() => setDust(makeDust()), 120);
    /* paper flaps clear at ~2.2s; the crimson curtain holds for a breath,
       then rolls apart and the overlay fades away */
    later(() => setPhase("parting"), 2350);
    later(() => setPhase("leaving"), 4220);
    later(onDone, 4920);
  }, [reduced, onSealTap, onDone]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  const rolling = phase !== "sealed" && !reduced;

  return (
    <div
      className={`fold-root ${rolling ? "is-open" : ""} ${
        phase === "parting" || phase === "leaving" ? "is-parting" : ""
      } ${phase === "leaving" ? "is-leaving" : ""}`}
      aria-label="Sealed wedding invitation"
    >
      <div className="fold-curtains" aria-hidden="true">
        <div className="fold-curtain-backdrop" />

        <div className="fold-curtain fold-curtain-l">
          <div className="fold-curtain-cloth">
            <span className="fold-curtain-sheen" />
            <span className="fold-curtain-roll" />
          </div>
        </div>
        <div className="fold-curtain fold-curtain-r">
          <div className="fold-curtain-cloth">
            <span className="fold-curtain-sheen" />
            <span className="fold-curtain-roll" />
          </div>
        </div>

        <div className="fold-curtain-glints">
          {CURTAIN_GLINTS.map((g, i) => (
            <span
              key={i}
              className={`fold-glint ${g.big ? "is-big" : ""}`}
              style={
                {
                  left: `${g.left}%`,
                  top: `${g.top}%`,
                  "--gs": `${g.size}px`,
                  "--gd": `${g.dur}s`,
                  "--gdelay": `${g.delay}s`,
                } as CSSProperties
              }
            />
          ))}
        </div>

        <span className="fold-curtain-rod" />
      </div>

      <Flap side="l" />
      <Flap side="r" />

      <div className="fold-center">
        <div className="fold-seal-wrap">
          <button
            type="button"
            className="fold-seal"
            onClick={open}
            aria-label="Pull the seal to open your invitation"
          >
            <svg viewBox="0 0 64 64" className="h-[62%] w-[62%]" aria-hidden="true">
              <text
                x="32"
                y="34"
                textAnchor="middle"
                dominantBaseline="central"
                fill="currentColor"
                fontFamily="'Noto Sans Gurmukhi', 'Raavi', 'Gurmukhi MN', sans-serif"
                fontSize="36"
                fontWeight="700"
              >
                ੴ
              </text>
            </svg>
          </button>
        </div>

        <div className="fold-caption">
          <p className="fold-prompt kicker">Pull the seal to open your invitation</p>
          <p className="fold-names font-script">
            {WEDDING.groom} &amp; {WEDDING.bride}
          </p>
        </div>
      </div>

      {dust.map((d) => (
        <svg
          key={d.id}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="fold-dust-heart"
          style={
            {
              left: `${d.left}%`,
              width: d.size,
              height: d.size,
              "--dx": `${d.dx}px`,
              "--dy": `${d.dy}px`,
              "--rot": `${d.rot}deg`,
              "--dur": `${d.dur}s`,
              "--delay": `${d.delay}s`,
              "--o": d.o,
            } as CSSProperties
          }
        >
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            fill={d.color}
          />
        </svg>
      ))}
    </div>
  );
}
