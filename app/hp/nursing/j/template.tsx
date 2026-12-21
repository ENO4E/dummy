import s from "./j.module.css";

// ページを開くたび（J案内のページ移動でも）、夜空にオーロラの帯が走り、
// 光の輪が 0→100% まで満ちたあと、円が縮むように幕が開いて中身がぼかしから現れる
export default function DesignJTemplate({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className={s.intro} aria-hidden="true">
        <span className={s.introBand} />
        <span className={s.introRing}>
          <svg viewBox="0 0 120 120">
            <defs>
              <linearGradient id="j-intro-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#46f0c8" />
                <stop offset="0.5" stopColor="#5b8cff" />
                <stop offset="1" stopColor="#c77dff" />
              </linearGradient>
            </defs>
            <circle cx="60" cy="60" r="52" className={s.introTrack} />
            <circle cx="60" cy="60" r="52" className={s.introArc} stroke="url(#j-intro-grad)" />
          </svg>
          <b className={s.introLogo}>LUMINA</b>
          <span className={s.introCount} />
        </span>
      </div>
      <div className={s.enter}>{children}</div>
    </>
  );
}
