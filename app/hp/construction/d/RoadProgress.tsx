"use client";

import { useEffect, useRef } from "react";

// ヘッダー下の道路。ページを読み進めると青い舗装が伸び、ダンプが右へ走る
export default function RoadProgress({ className = "", truckClass = "" }: { className?: string; truckClass?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.setProperty("--p", (max > 0 ? Math.min(1, window.scrollY / max) : 0).toFixed(4));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return (
    <div ref={ref} className={className} aria-hidden="true">
      <span className={truckClass}>
        <svg viewBox="0 0 34 18" width="34" height="18">
          <path d="M1 4 H19 L21 12 H1 Z" fill="#1d4ed8" />
          <path d="M21 6 H27 L32 10 V13 H21 Z" fill="#0f2a6b" />
          <rect x="24" y="7.5" width="3.5" height="2.5" fill="#7cc4fa" />
          <circle cx="7" cy="14" r="3" fill="#0f172a" stroke="#fff" strokeWidth="1" />
          <circle cx="27" cy="14" r="3" fill="#0f172a" stroke="#fff" strokeWidth="1" />
        </svg>
      </span>
    </div>
  );
}
