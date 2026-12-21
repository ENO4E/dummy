"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import s from "./j.module.css";

// ポインタの位置に合わせて 3D に傾くガラスのカード。光の反射（--mx, --my）も追従する。
// 動きを減らす設定・タッチ端末では傾けない（CSS 側でも止める）
export default function Tilt({
  children,
  className = "",
  max = 10,
  style,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - py) * max}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * max}deg`);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    el.dataset.tilt = "1";
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.dataset.tilt = "";
  };

  return (
    <div ref={ref} className={`${s.tilt} ${className}`} style={style} onPointerMove={onMove} onPointerLeave={onLeave}>
      <span className={s.sheen} aria-hidden="true" />
      {children}
    </div>
  );
}
