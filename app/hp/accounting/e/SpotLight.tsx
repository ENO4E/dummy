"use client";

import { useEffect, useRef } from "react";
import s from "./e.module.css";

// data-spot を付けた要素の上でポインタの位置を CSS 変数（--mx, --my）に渡す（カードの光の追従）。
// data-tilt を付けた要素は、ポインタの位置に合わせて立体的に傾く（--rx, --ry）。
// 画面全体では、ポインタのまわりにほのかな光（オーラ）がついてくる
export default function SpotLight() {
  const aura = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let x = 0;
    let y = 0;
    let tilted: HTMLElement | null = null;

    const resetTilt = () => {
      if (!tilted) return;
      tilted.style.setProperty("--rx", "0deg");
      tilted.style.setProperty("--ry", "0deg");
      tilted = null;
    };

    const move = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const el = target?.closest?.("[data-spot]") as HTMLElement | null;
      if (el) {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      if (reduce || e.pointerType !== "mouse") return;

      const t = target?.closest?.("[data-tilt]") as HTMLElement | null;
      if (t !== tilted) resetTilt();
      if (t) {
        const r = t.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        t.style.setProperty("--rx", `${(-py * 8).toFixed(2)}deg`);
        t.style.setProperty("--ry", `${(px * 10).toFixed(2)}deg`);
        tilted = t;
      }

      x = e.clientX;
      y = e.clientY;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          const a = aura.current;
          if (a) {
            a.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            a.style.opacity = "1";
          }
        });
      }
    };
    const leave = () => {
      resetTilt();
      if (aura.current) aura.current.style.opacity = "0";
    };

    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <span ref={aura} className={s.aura} aria-hidden="true" />;
}
