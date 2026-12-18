"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

// マウスに吸い寄せられるボタン。中身（data-mag-inner）はさらに少し大きく動く
export default function Magnetic({ children, className = "", strength = 0.3 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const move = (e: PointerEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.setProperty("--tx", `${(dx * strength).toFixed(1)}px`);
    el.style.setProperty("--ty", `${(dy * strength).toFixed(1)}px`);
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tx", "0px");
    el.style.setProperty("--ty", "0px");
  };
  return (
    <span ref={ref} className={className} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </span>
  );
}
