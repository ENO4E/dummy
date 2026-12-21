import type { ReactNode } from "react";
import Link from "next/link";
import s from "./i.module.css";
import Show from "./Show";
import { station } from "../_shared/data";

// I案（Photo Magazine）の部品。雑誌の誌面のような写真・見出し・柱・ノンブル

// 見出しの文字が1文字ずつ、ページをめくるように起き上がる
export function Flip({
  text,
  as = "h2",
  className = "",
  delay = 0,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
}) {
  const lines = text.split("\n");
  let n = 0;
  return (
    <Show as={as} className={`${s.flip} ${className}`}>
      <span className={s.srOnly}>{lines.join("")}</span>
      {lines.map((line, li) => (
        <span key={li} className={s.flipLine} aria-hidden="true">
          {Array.from(line).map((ch, ci) => {
            const i = n++;
            return (
              <span key={ci} className={s.ch} style={{ transitionDelay: `${delay + i * 45}ms` }}>
                {ch === " " ? "\u00a0" : ch}
              </span>
            );
          })}
        </span>
      ))}
    </Show>
  );
}

// 写真（写実寄りのイラスト）。画面に入ると枠が開きながら拡大して現れる。キャプションと図番号つき
export function Photo({
  src,
  alt,
  caption,
  fig,
  className = "",
  pos = "50% 40%",
  tall = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  fig?: string;
  className?: string;
  pos?: string;
  tall?: boolean;
}) {
  return (
    <Show as="figure" className={`${s.photo} ${tall ? s.photoTall : ""} ${className}`}>
      <span className={s.photoFrame}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} style={{ objectPosition: pos }} loading="lazy" />
      </span>
      {(caption || fig) && (
        <figcaption className={s.caption}>
          {fig && <b>{fig}</b>}
          {caption}
        </figcaption>
      )}
    </Show>
  );
}

// 誌面の柱（ページ上部の小見出し）とノンブル
export function Folio({ no, label, en }: { no: string; label: string; en: string }) {
  return (
    <Show className={s.folio}>
      <span className={s.folioNo}>P.{no}</span>
      <span className={s.folioRule} />
      <span className={s.folioEn}>{en}</span>
      <span>{label}</span>
    </Show>
  );
}

// 流れる見出し帯（表紙のコピー）
export function Ticker({ words }: { words: string[] }) {
  return (
    <div className={s.ticker} aria-hidden="true">
      <div className={s.tickerTrack}>
        {[...words, ...words].map((w, i) => (
          <span key={i}>
            {w}
            <i>✳︎</i>
          </span>
        ))}
      </div>
    </div>
  );
}

// 下層ページの扉（特集の扉ページのように）
export function Opener({
  no,
  en,
  label,
  title,
  lead,
  img,
  alt,
  pos = "50% 40%",
  credit,
}: {
  no: string;
  en: string;
  label: string;
  title: string;
  lead: string;
  img: string;
  alt: string;
  pos?: string;
  credit: string;
}) {
  return (
    <section className={s.opener}>
      <div className={s.openerImg}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt={alt} style={{ objectPosition: pos }} />
        <span className={s.openerShade} aria-hidden="true" />
        <p className={s.openerEn} aria-hidden="true">{en}</p>
      </div>
      <div className={s.openerText}>
        <p className={s.openerMeta}>
          <Link href="/hp/nursing/i/">LUMINA</Link> / Feature P.{no} — {label}
        </p>
        <Flip as="h1" text={title} className={s.openerTitle} delay={500} />
        <p className={s.openerLead}>{lead}</p>
        <p className={s.credit}>{credit}</p>
      </div>
    </section>
  );
}

// 本文の段組み（1文字目を大きくするドロップキャップつき）
export function Columns({ children, cols = 2 }: { children: ReactNode; cols?: 2 | 3 }) {
  return <div className={`${s.columns} ${cols === 3 ? s.columns3 : ""}`}>{children}</div>;
}

// 引用（プルクオート）。罫線が伸びてから言葉が出る
export function Pull({ children, by }: { children: ReactNode; by?: string }) {
  return (
    <Show as="blockquote" className={s.pull}>
      <p>{children}</p>
      {by && <cite>— {by}</cite>}
    </Show>
  );
}

// 裏表紙のようなご相談の案内
export function BackCover() {
  return (
    <section className={s.back} id="contact">
      <div className={s.backInner}>
        <p className={s.kicker}>Back cover — Contact</p>
        <Flip text={"ご相談は、\nお電話一本から。"} className={s.backTitle} />
        <p>ご本人・ご家族・ケアマネジャーさん、どなたからでも。まだ利用を決めていない段階のご相談も歓迎しています。</p>
        <p className={s.backTel}>
          <small>TEL</small>
          {station.tel}
        </p>
        <p className={s.backNote}>{station.hours}　※デモ用の架空の番号です</p>
      </div>
      <div className={s.barcode} aria-hidden="true">
        <span />
        <small>LUMINA JOURNAL VOL.12</small>
      </div>
    </section>
  );
}
