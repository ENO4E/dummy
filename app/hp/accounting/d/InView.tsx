"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

// 画面に入ったら onClass を付ける（子要素の CSS アニメーションの開始用）
export default function InView({
  children,
  className = "",
  onClass,
  style,
  threshold = 0.25,
}: {
  children: ReactNode;
  className?: string;
  onClass: string;
  style?: CSSProperties;
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <div ref={ref} className={`${className} ${on ? onClass : ""}`} style={style}>
      {children}
    </div>
  );
}
