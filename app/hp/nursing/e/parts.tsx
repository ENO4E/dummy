import Link from "next/link";
import s from "./e.module.css";
import Reveal from "../../_shared/Reveal";

// E案の各ページで使う部品（流れる文字帯・走る罫線・下層ページの見出し・次のページへ）

const ticker = ["HOME NURSING", "訪問看護", "24H / 365D", "医療的ケア", "REHABILITATION", "リハビリ", "END-OF-LIFE CARE", "看取り"];

export function Marquee({ reverse = false, words = ticker }: { reverse?: boolean; words?: string[] }) {
  return (
    <div className={`${s.marquee} ${reverse ? s.marqueeRev : ""}`} aria-hidden="true">
      <div className={s.marqueeTrack}>
        {[...words, ...words].map((w, i) => (
          <span key={i}>{w}<i>●</i></span>
        ))}
      </div>
    </div>
  );
}

// 罫線が左から引かれる
export function Rule({ delay = 0 }: { delay?: number }) {
  return (
    <Reveal variant="clip" delay={delay}>
      <span className={s.rule} aria-hidden="true" />
    </Reveal>
  );
}

// 下層ページの見出し：巨大な英字が1文字ずつマスクの下からせり上がり、罫線が走る
export function PageHead({ no, en, jp, lead }: { no: string; en: string; jp: string; lead: string }) {
  return (
    <section className={s.pageHead}>
      <div className={s.crumb}>
        <Link href="/hp/nursing/e/">LUMINA</Link>
        <span>/</span>
        <span>{en}</span>
        <span className={s.crumbNo}>[{no}]</span>
      </div>
      <span className={s.runLine} aria-hidden="true" />
      <h1 className={s.pageEn} aria-label={en}>
        {[...en].map((c, i) => (
          <span key={i} className={s.charMask} aria-hidden="true">
            <span style={{ animationDelay: `${0.75 + i * 0.055}s` }}>{c}</span>
          </span>
        ))}
        <span className={s.dot} aria-hidden="true">.</span>
      </h1>
      <span className={`${s.runLine} ${s.runLate}`} aria-hidden="true" />
      <div className={s.pageHeadBottom}>
        <p className={s.pageJp}>{jp}</p>
        <p className={s.pageLead}>{lead}</p>
      </div>
    </section>
  );
}

// ページ下の「次へ」。ホバーで青が下から満ちる
export function NextPage({ href, en, jp }: { href: string; en: string; jp: string }) {
  return (
    <Link href={href} className={s.next}>
      <span className={s.mono}>Next page —</span>
      <span className={s.nextEn}>{en}<i>→</i></span>
      <span className={s.nextJp}>{jp}</span>
    </Link>
  );
}

// スクロールに合わせて横へ流れる巨大な白抜き文字。accent の語だけ青で塗る
export function ScrollWord({ words, accent }: { words: string[]; accent?: string }) {
  const list = [...words, ...words];
  return (
    <div className={s.scrollWord} aria-hidden="true">
      <span>
        {list.map((w, i) => (
          <span key={i}>{w === accent ? <b>{w}</b> : w}{" — "}</span>
        ))}
      </span>
    </div>
  );
}
