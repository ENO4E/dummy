"use client";

import { useRef, type ReactNode } from "react";

// ポインタの位置に光が追いかけてくる枠（C案ヒーロー用）。位置は CSS 変数 --gx / --gy で渡す
export default function HeroGlow({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  const ref = useRef<HTMLElement>(null);

  const move = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--gx", `${(e.clientX - r.left).toFixed(0)}px`);
    el.style.setProperty("--gy", `${(e.clientY - r.top).toFixed(0)}px`);
    el.style.setProperty("--go", "1");
  };
  const leave = () => ref.current?.style.setProperty("--go", "0");

  return (
    <section ref={ref} id={id} className={className} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </section>
  );
}
