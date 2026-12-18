"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import s from "./Reveal.module.css";

// 画面に入ったときにふわっと表示する。variant で動き方を選ぶ
export default function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "left" | "right" | "zoom" | "fade" | "clip";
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
      // clip は最初ほぼ全部隠れていて交差の割合が小さいので、少しでも入ったら表示する
      { threshold: variant === "clip" ? 0 : 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [variant]);

  return (
    <div
      ref={ref}
      className={`${s.reveal} ${s[variant]} ${shown ? s.shown : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </div>
  );
}
