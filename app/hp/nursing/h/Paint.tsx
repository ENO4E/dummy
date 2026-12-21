"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

// 画面に入ったら data-on="1" を付ける。にじみ・筆の線などの演出は CSS 側で data-on を見て始める
export default function Paint({
  as = "div",
  className,
  style,
  children,
  threshold = 0.18,
}: {
  as?: "div" | "section" | "figure" | "span" | "li" | "article" | "ol" | "ul";
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  threshold?: number;
}) {
  const ref = useRef<HTMLElement>(null);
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
      { threshold, rootMargin: "0px 0px -50px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  const Tag = as as ElementType;
  return (
    <Tag ref={ref} className={className} style={style} data-on={on ? "1" : "0"}>
      {children}
    </Tag>
  );
}
