"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const srOnly = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" } as const;

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/_-+";

// 文字がランダムな英数字から本来の文字へ「解読」されるように変わる。画面に入ったとき・ホバーしたときに動く
export default function Scramble({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [out, setOut] = useState(text);
  const raf = useRef(0);

  const run = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(raf.current);
    const start = performance.now();
    const dur = 300 + text.length * 45;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const fixed = Math.floor(t * text.length);
      let s = "";
      for (let i = 0; i < text.length; i++) {
        const c = text[i];
        s += i < fixed || c === " " ? c : CHARS[Math.floor(Math.random() * CHARS.length)];
      }
      setOut(s);
      if (t < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, [text]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      timer = window.setTimeout(run, delay);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(raf.current);
    };
  }, [run, delay]);

  return (
    <span ref={ref} className={className} onPointerEnter={run}>
      <span aria-hidden="true">{out}</span>
      <span style={srOnly}>{text}</span>
    </span>
  );
}
