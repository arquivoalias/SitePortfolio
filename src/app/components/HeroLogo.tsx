import { useEffect, useId, useRef, useState } from "react";
import { LOGO_PATHS, LOGO_VIEWBOX } from "./logoPaths";

/* ─────────────────────────  AJUSTES  ───────────────────────── */

const TOTAL_MS = 2600;   // duração total da escrita
const OVERLAP = 0.85;    // 1 = cada traço espera o anterior acabar; menor = mais sobreposição
const GAP_MS = 45;       // respiro entre letras (os laços internos entram colados na letra)
const MASK_WIDTH = 90;   // largura da "caneta" que revela a letra (abaixo de ~70 pode sobrar pontinha)

/**
 * Ordem em que cada contorno é escrito (índices de LOGO_PATHS):
 * 0 V · 1 "al" · 2 laço do a · 3 e · 4 laço do e · 5 n · 6 t · 7 i · 8 pingo · 9 n · 10 a
 * 11 laço do a · 13 haste do R · 12 bojo do R · 14 laço do R · 15 e · 16 laço do e · 17 a
 * 18 laço do a · 19 l
 */
const ORDER = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 12, 14, 15, 16, 17, 18, 19];

// Laços internos (miolo do a, e, R, pingo do i): começam logo após a letra-mãe, sem respiro.
const COUNTERS = new Set([2, 4, 8, 11, 14, 16, 18]);

/* ─────────────────────────  LINHA DO TEMPO  ───────────────────────── */

type Slot = { start: number; dur: number };

function buildTimeline(): { slots: Slot[]; end: number } {
  const vis = LOGO_PATHS.map((p) => p.length * p.fEnd);
  const total = vis.reduce((a, b) => a + b, 0);
  const last = ORDER[ORDER.length - 1];

  const gaps = ORDER.slice(1).filter((k) => !COUNTERS.has(k)).length * GAP_MS;
  const speed = (OVERLAP * (total - vis[last]) + vis[last]) / (TOTAL_MS - gaps); // unidades/ms

  const slots: Slot[] = [];
  let t = 0;
  ORDER.forEach((k, n) => {
    const dur = vis[k] / speed;
    slots[k] = { start: t, dur };
    const next = ORDER[n + 1];
    t += OVERLAP * dur + (next !== undefined && COUNTERS.has(next) ? 0 : GAP_MS);
  });

  return { slots, end: Math.max(...slots.map((s) => s.start + s.dur)) };
}

const { slots: SLOTS, end: END_MS } = buildTimeline();

// easeInOutSine: cada traço acelera e freia de leve, como uma mão de verdade
const ease = (u: number) => (1 - Math.cos(Math.PI * u)) / 2;

/* ─────────────────────────  COMPONENTE  ───────────────────────── */

type Props = {
  /** Começa a escrever quando vira true (ex.: junto do fade do hero). */
  start?: boolean;
  className?: string;
  onDone?: () => void;
};

export default function HeroLogo({ start = true, className = "", onDone }: Props) {
  const id = useId().replace(/:/g, "");
  const [mode, setMode] = useState<"idle" | "done">("idle");
  const penRefs = useRef<(SVGPathElement | null)[]>([]);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    if (!start || mode === "done") return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setMode("done");
      onDoneRef.current?.();
      return;
    }

    let raf = 0;
    let t0 = 0;
    const finished = new Array(LOGO_PATHS.length).fill(false);

    const tick = (now: number) => {
      if (!t0) t0 = now;
      const ms = now - t0;

      LOGO_PATHS.forEach((p, k) => {
        if (finished[k]) return;
        const u = (ms - SLOTS[k].start) / SLOTS[k].dur;
        if (u <= 0) return;

        const pen = penRefs.current[k];
        if (!pen) return;

        if (pen.getAttribute("visibility") !== "visible") {
          pen.setAttribute("visibility", "visible");
        }

        const clamped = Math.min(u, 1);
        const drawn = p.fEnd * ease(clamped) * p.length;
        pen.setAttribute("stroke-dasharray", `${drawn} ${p.length * 3}`);

        if (u >= 1) finished[k] = true;
      });

      if (ms >= END_MS) {
        // estado final: só os preenchimentos, sem máscara — é a logo estática de verdade
        setMode("done");
        onDoneRef.current?.();
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, mode]);

  const animating = mode !== "done";

  return (
    <svg
      className={`hero-logo ${className}`.trim()}
      viewBox={LOGO_VIEWBOX}
      role="img"
      aria-label="Valentina Real"
    >
      {animating && (
        <defs>
          {LOGO_PATHS.map((p, k) => (
            <mask
              key={k}
              id={`${id}-m${k}`}
              maskUnits="userSpaceOnUse"
              x={0}
              y={0}
              width={5259}
              height={1143}
            >
              <path
                ref={(el) => {
                  penRefs.current[k] = el;
                }}
                d={p.d}
                fill="none"
                stroke="#fff"
                strokeWidth={MASK_WIDTH}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={`0 ${p.length * 3}`}
                visibility="hidden"
              />
            </mask>
          ))}
        </defs>
      )}

      {LOGO_PATHS.map((p, k) => (
        <path
          key={k}
          d={p.d}
          fill="currentColor"
          mask={animating ? `url(#${id}-m${k})` : undefined}
        />
      ))}
    </svg>
  );
}