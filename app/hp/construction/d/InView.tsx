"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// 画面に入ったら data-in="true" を付ける（中の要素を CSS で順に動かすため）
export default function InView({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} data-in={inView ? "true" : "false"}>
      {children}
    </div>
  );
}
