import s from "./d.module.css";

// D案の各ページで使う、ゆらゆら流れる波形の区切り・流れる文字帯・しゃぼん玉

// 1周期 1440 の波を2周期ぶん描き、横に流し続ける（つなぎ目が出ない）
export function Wave({ fill, flip = false }: { fill: string; flip?: boolean }) {
  return (
    <div className={s.wave} style={flip ? { transform: "scaleY(-1)" } : undefined} aria-hidden="true">
      <svg viewBox="0 0 2880 80" preserveAspectRatio="none" className={s.waveSvg}>
        <path d="M0 40 Q 360 0 720 40 T 1440 40 T 2160 40 T 2880 40 V80 H0 Z" fill={fill} />
      </svg>
      <svg viewBox="0 0 2880 80" preserveAspectRatio="none" className={`${s.waveSvg} ${s.waveBack}`}>
        <path d="M0 50 Q 360 20 720 50 T 1440 50 T 2160 50 T 2880 50 V80 H0 Z" fill={fill} />
      </svg>
    </div>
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

// ヒーローの絵のまわりを、しゃぼん玉がふわふわ昇っていく
const bubbles = [
  { left: "6%", size: 26, delay: 0, dur: 9 },
  { left: "22%", size: 14, delay: -3, dur: 7 },
  { left: "48%", size: 34, delay: -6, dur: 11 },
  { left: "66%", size: 18, delay: -1.5, dur: 8 },
  { left: "82%", size: 24, delay: -4.5, dur: 10 },
  { left: "92%", size: 12, delay: -7, dur: 6.5 },
];

export function Bubbles() {
  return (
    <div className={s.bubbles} aria-hidden="true">
      {bubbles.map((b, i) => (
        <span key={i} style={{ left: b.left, width: b.size, height: b.size, animationDelay: `${b.delay}s`, animationDuration: `${b.dur}s` }} />
      ))}
    </div>
  );
}
