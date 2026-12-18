"use client";

import { useEffect, useRef } from "react";

// ネオンバイオレットのカーソル風の円。リンクや data-cursor の要素に乗ると大きくなる（マウスのある端末だけ）
export default function Cursor({ className = "", bigClass = "" }: { className?: string; bigClass?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = -100, y = -100, cx = -100, cy = -100, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.style.opacity = "1";
      const t = e.target as Element | null;
      const hit = t?.closest?.("a, button, [data-cursor]");
      if (bigClass) el.classList.toggle(bigClass, !!hit);
    };
    const leave = () => {
      el.style.opacity = "0";
    };
    const tick = () => {
      cx += (x - cx) * (reduce ? 1 : 0.2);
      cy += (y - cy) * (reduce ? 1 : 0.2);
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [bigClass]);

  return (
    <div ref={ref} className={className} aria-hidden="true">
      <span />
    </div>
  );
}
