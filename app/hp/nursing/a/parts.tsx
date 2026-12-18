import s from "./a.module.css";
import Reveal from "../../_shared/Reveal";

// A案の各ページで使う、縦書きの見出しと細い罫線

// 縦書きの見出しを一文字ずつ、墨がにじむように出す
export function VerticalTitle({ lines, className = "" }: { lines: string[]; className?: string }) {
  return (
    <h1 className={`${s.heroTitle} ${className}`} aria-label={lines.join("")}>
      {lines.map((line, li) => (
        <span key={line} className={s.titleLine} aria-hidden="true">
          {[...line].map((c, i) => (
            <span key={i} className={s.char} style={{ animationDelay: `${300 + (li * 9 + i) * 110}ms` }}>
              {c}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

// 細い罫線が左から引かれる
export function Rule({ delay = 0, dark = false }: { delay?: number; dark?: boolean }) {
  return (
    <Reveal variant="clip" delay={delay} style={{ transitionDuration: "1.6s" }}>
      <span className={`${s.rule} ${dark ? s.ruleDark : ""}`} aria-hidden="true" />
    </Reveal>
  );
}

export const slow = { transitionDuration: "1.6s" };
