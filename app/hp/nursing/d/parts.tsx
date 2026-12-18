import s from "./d.module.css";

// D案の各ページで使う、波形の区切りと流れる文字帯

export function Wave({ fill, flip = false }: { fill: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={s.wave} style={flip ? { transform: "scaleY(-1)" } : undefined} aria-hidden="true">
      <path d="M0 40 C 240 90 480 -10 720 40 S 1200 90 1440 40 V80 H0 Z" fill={fill} />
    </svg>
  );
}

const defaultWords = ["医療的ケア", "リハビリ", "ターミナルケア", "小児訪問看護", "精神科訪問看護", "24時間対応"];

export function Marquee({ words = defaultWords, reverse = false }: { words?: string[]; reverse?: boolean }) {
  return (
    <div className={`${s.marquee} ${reverse ? s.marqueeRev : ""}`} aria-hidden="true">
      <div className={s.marqueeTrack}>
        {[...words, ...words].map((w, i) => (
          <span key={i}>{w}<i>✿</i></span>
        ))}
      </div>
    </div>
  );
}
