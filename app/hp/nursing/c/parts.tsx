import Link from "next/link";
import s from "./c.module.css";
import DummyPhoto, { type Tone } from "../_shared/DummyPhoto";

// C案の各ページで使う、映画のような演出の部品

// 上下の黒い帯が開いて、映画が始まるようにヒーローが現れる
export function Letterbox() {
  return (
    <div className={s.letterbox} aria-hidden="true">
      <span />
      <span />
    </div>
  );
}

// フィルムの粒子感
export function Grain() {
  return <div className={s.grain} aria-hidden="true" />;
}

// 画面の隅に出る録画中の表示（タイムコード）
export function Rec({ code }: { code: string }) {
  return (
    <p className={s.rec} aria-hidden="true">
      <i />REC <span>{code}</span>
    </p>
  );
}

// 見出しを一行ずつ、下から差し込むように出す
export function TitleLines({ lines, className = "", delay = 900 }: { lines: string[]; className?: string; delay?: number }) {
  return (
    <h1 className={`${s.lines} ${className}`} aria-label={lines.join("")}>
      {lines.map((l, i) => (
        <span key={l} className={s.line} aria-hidden="true">
          <span style={{ animationDelay: `${delay + i * 260}ms` }}>{l}</span>
        </span>
      ))}
    </h1>
  );
}

// 流れる文字帯
export function Band({ words }: { words: string[] }) {
  return (
    <div className={s.band} aria-hidden="true">
      <div className={s.bandTrack}>
        {[...words, ...words].map((w, i) => (
          <span key={i}>{w}<i>✦</i></span>
        ))}
      </div>
    </div>
  );
}

// 下層ページの頭：全幅の写真＋帯＋見出し
export function PageHero({
  chapter,
  crumb,
  lines,
  lead,
  photo,
  tone = "night",
  code,
}: {
  chapter: string;
  crumb: string;
  lines: string[];
  lead: string;
  photo: string;
  tone?: Tone;
  code: string;
}) {
  return (
    <section className={s.pageHero}>
      <DummyPhoto label={photo} tone={tone} className={s.heroBg} />
      <div className={s.shade} aria-hidden="true" />
      <Grain />
      <Letterbox />
      <Rec code={code} />
      <div className={s.pageHeroBody}>
        <p className={s.time}>
          <Link href="/hp/nursing/c/">LUMINA</Link>　/　{crumb}　—　{chapter}
        </p>
        <TitleLines lines={lines} className={s.pageTitle} />
        <p className={s.heroLead}>{lead}</p>
      </div>
    </section>
  );
}
