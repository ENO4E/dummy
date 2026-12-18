import type { Metadata } from "next";
import s from "../e.module.css";
import u from "../sub.module.css";
import Reveal from "../../../_shared/Reveal";
import { flow, station } from "../../_shared/data";
import { NextPage, PageHead, Rule } from "../parts";

export const metadata: Metadata = { title: "ご利用の流れ・よくある質問 | E案 Swiss Cool" };

const stepNotes = ["相談だけでも費用はかかりません。", "所要時間は30〜60分ほどです。", "手続きはステーションが代行します。", "最短で翌日から訪問できます（デモ用の例示）。"];

// ご利用者向けのよくある質問（デモ用の架空の内容）
const qa = [
  { q: "主治医がいなくても利用できますか？", a: "訪問看護には主治医の指示書が必要です。かかりつけ医がいない場合は、地域の在宅医をご紹介します。" },
  { q: "家族が仕事で不在の時間でも訪問できますか？", a: "はい。ご本人の同意があれば、ご家族が不在の時間帯でも訪問できます。訪問の記録は連絡ノートやアプリで共有します。" },
  { q: "夜中に具合が悪くなったら？", a: "24時間対応の契約をされている方は、夜間・休日も看護師につながる電話番号へご連絡ください。必要に応じて訪問します。" },
  { q: "介護保険と医療保険、どちらになりますか？", a: "年齢や病状、要介護認定の有無によって決まります。初回の面談で確認し、わかりやすくご説明します。" },
  { q: "ケアマネジャーを通さないと申し込めませんか？", a: "ご本人・ご家族から直接ご相談いただいても大丈夫です。必要な連絡はステーションから行います。" },
];

export default function DesignEFlow() {
  return (
    <>
      <PageHead no="04" en="FLOW" jp="ご利用の流れ" lead="はじめての方にも安心してご利用いただけるよう、ご相談から訪問開始まで、看護師がひとつずつご案内します。ケアマネジャー経由のご相談も受け付けています。" />

      <section className={u.steps}>
        {flow.map((f, i) => (
          <article key={f.step} className={u.step}>
            <span className={u.stepBig}>{String(i + 1).padStart(2, "0")}</span>
            <div className={u.stepBody}>
              <span className={`${s.mono} ${u.lab}`}>{f.step}</span>
              <Reveal variant="left"><h2>{f.title}</h2></Reveal>
              <Reveal variant="up" delay={120}><p>{f.text}</p></Reveal>
              <Reveal variant="up" delay={200}><p className={u.stepNote}>→ {stepNotes[i]}</p></Reveal>
            </div>
          </article>
        ))}
      </section>

      <section className={s.section}>
        <div className={s.secHead}>
          <span className={s.secNo}>Q</span>
          <Reveal variant="left"><h2>よくある質問<small>FAQ</small></h2></Reveal>
        </div>
        <Rule />
        <div className={u.faq}>
          {qa.map((x, i) => (
            <Reveal key={x.q} variant="up" delay={i * 70}>
              <details className={u.qa}>
                <summary>
                  <span className={`${s.mono} ${u.lab}`}>Q.{String(i + 1).padStart(2, "0")}</span>
                  <span>{x.q}</span>
                  <i aria-hidden="true" />
                </summary>
                <p>{x.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={u.contact}>
        <p className={`${s.mono} ${u.lab}`}>Contact</p>
        <h2 className={u.contactTitle}>
          <span className={s.mask}><Reveal variant="up" className={s.rise}>CALL US</Reveal></span>
        </h2>
        <div className={u.contactGrid}>
          <a href={`tel:${station.tel}`} className={u.contactTel}>{station.tel}</a>
          <p>{station.hours}<br />ご本人・ご家族・ケアマネジャーの方、どなたからでもどうぞ。</p>
        </div>
      </section>

      <NextPage href="/hp/nursing/e/news/" en="NEWS" jp="お知らせへ" />
    </>
  );
}
