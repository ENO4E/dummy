"use client";

import { useEffect, useState } from "react";
import s from "./i.module.css";

// 雑誌の「読み進めた量」を示す細いバーと、今のページ数（P.xx / yy）
export default function Progress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  const page = Math.max(1, Math.round(p * 47) + 1);
  return (
    <div className={s.progress} aria-hidden="true">
      <span className={s.progressBar} style={{ transform: `scaleX(${p})` }} />
      <span className={s.progressPage}>P.{String(page).padStart(2, "0")} / 48</span>
    </div>
  );
}
