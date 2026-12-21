"use client";

import { useEffect, useRef } from "react";
import s from "./j.module.css";

// ポインタを少し遅れて追いかける、オーロラ色の柔らかい光。
// マウス操作の端末だけで動かし、動きを減らす設定のときは出さない
export default function Glow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 3;
    let tx = x;
    let ty = y;
    let raf = 0;
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      el.dataset.on = "1";
      const hit = e.target instanceof Element && e.target.closest("a, button, summary");
      el.dataset.hover = hit ? "1" : "";
    };
    const leave = () => {
      el.dataset.on = "";
    };
    const loop = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className={s.glow} aria-hidden="true">
      <span className={s.glowHalo} />
      <span className={s.glowCore} />
    </div>
  );
}
