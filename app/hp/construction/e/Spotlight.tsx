"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

// 中の要素にマウス位置（--mx / --my）を渡す。CSS で光が追いかけるホバーを作る
export default function Spotlight({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} className={className} onPointerMove={move} data-cursor>
      {children}
    </div>
  );
}
