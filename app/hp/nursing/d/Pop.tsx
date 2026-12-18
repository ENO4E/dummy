"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import s from "./d.module.css";

// D案用：画面に入ると、ぽよんと弾むように現れる。
// 位置ずらしは translate / scale / rotate（個別プロパティ）で行うので、要素自身のホバーの transform とぶつからない。
// 現れたあとは data-in が付くので、子の演出（線を描くなど）のきっかけにも使える
export default function Pop({
  children,
  delay = 0,
  className = "",
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${s.pop} ${shown ? s.popIn : ""} ${className}`}
      style={{ ...style, animationDelay: `${delay}ms` }}
      data-in={shown ? "1" : undefined}
    >
      {children}
    </div>
  );
}
