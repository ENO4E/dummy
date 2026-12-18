import type { Metadata } from "next";
import Link from "next/link";
import u from "../sub.module.css";
import DummyPhoto from "../../_shared/DummyPhoto";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import { voices } from "../../_shared/data";

export const metadata: Metadata = { title: "スタッフ | B案 Bento Cool" };

// 職種の構成（人数はデモ用の例示）
const roles = [
  { name: "看護師", n: 8, ratio: 0.66 },
  { name: "理学療法士", n: 3, ratio: 0.25 },
  { name: "作業療法士", n: 1, ratio: 0.1 },
  { name: "事務スタッフ", n: 1, ratio: 0.1 },
];

const voiceTags = [
  ["病院から転職", "日勤のみ", "子育て中"],
  ["訪問リハビリ", "電動自転車派", "週末はキャンプ"],
  ["新卒1年目", "同行訪問中", "勉強会が好き"],
];

// チームのしくみ（デモ用の例示）
const system = [
  { icon: "☀", title: "朝のミーティング", text: "毎朝15分、その日の訪問先と気になる利用者さんの様子を全員で共有します。" },
  { icon: "⇆", title: "同行訪問", text: "入職後1〜3か月は先輩と一緒に訪問。ひとり立ちのタイミングは一緒に決めます。" },
  { icon: "☎", title: "オンコールの相談", text: "夜間の電話当番中も、管理者に電話で相談できる二段構えの体制です。" },
  { icon: "✎", title: "月1回の勉強会", text: "事例検討や新しいケアの共有を、職種をこえて学び合います。" },
];

const faqs = [
  { q: "看護師とリハビリ職は、どう連携していますか？", a: "同じ利用者さんを担当するスタッフで、週に1回ケアの方針を話し合っています。訪問の記録はタブレットでいつでも見られます。" },
  { q: "ひとりで訪問するのは不安です。", a: "判断に迷ったら、その場で事業所に電話して相談できます。1年目のオンコールは先輩と2人体制です（デモ用の例示）。" },
  { q: "スタッフの年代はどのくらいですか？", a: "20代から50代まで幅広く在籍しています。子育て中のスタッフも多く、急なお休みもお互いさまで調整しています。" },
];

export default function DesignBStaff() {
  return (
    <>
      <section className={u.pageBento}>
        <div className={`${u.tile} ${u.pMain}`}>
          <p className={u.crumb}><Link href="/hp/nursing/b/">トップ</Link> / スタッフ</p>
          <span className={u.badge}>Team</span>
          <svg className={u.spark} viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3v34M3 20h34M8 8l24 24M32 8 8 32" /></svg>
          <span className={u.cube} aria-hidden="true" />
          <h1>
            チームで、
            <br />
            <span className={u.grad}>ひとりを支える。</span>
          </h1>
          <p>看護師・理学療法士・作業療法士が、職種の垣根なく相談し合うチームです。ここで働く人たちを紹介します。</p>
        </div>
        <DummyPhoto label="スタッフ集合" tone="mono" cool className={`${u.tile} ${u.pPhoto}`} />
        <div className={`${u.tile} ${u.pS1}`}>
          <span className={u.big}><CountUp to={13} duration={1200} /><small>人</small></span>
          <p>いっしょに働くなかま</p>
          <span className={u.ring} aria-hidden="true" />
        </div>
        <Link href="/hp/nursing/recruit/" className={`${u.tile} ${u.pS2}`}>
          <span className={u.big}>↗</span>
          <p>採用情報を見る</p>
        </Link>
      </section>

      <section className={u.section}>
        <Reveal variant="up"><h2 className={u.h2}>職種の構成</h2></Reveal>
        <div className={u.roles}>
          {roles.map((r, i) => (
            <Reveal key={r.name} variant="zoom" delay={i * 110}>
              <div className={`${u.card} ${u.role} ${u.lift}`}>
                <b><CountUp to={r.n} duration={1200} /><small>人</small></b>
                <h3>{r.name}</h3>
                <div className={u.meter} aria-hidden="true">
                  <i style={{ width: `${r.ratio * 100}%`, animationDelay: `${i * -0.8}s` }} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className={u.note}>※ 人数はデモ用の例示です</p>
      </section>

      <section className={u.section}>
        <Reveal variant="up"><h2 className={u.h2}>スタッフの声</h2></Reveal>
        <div className={u.voices}>
          {voices.map((v, i) => (
            <Reveal key={v.name} variant="zoom" delay={i * 130}>
              <article className={`${u.voice} ${u.lift}`}>
                <DummyPhoto label={`${v.name}の写真`} tone="mono" cool className={u.voicePhoto} />
                <div className={u.voiceBody}>
                  <small>{v.name}・{v.years}</small>
                  <q>{v.text}</q>
                  <div className={u.tags}>
                    {voiceTags[i].map((t) => <span key={t}>#{t}</span>)}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={u.section}>
        <Reveal variant="up"><h2 className={u.h2}>チームのしくみ</h2></Reveal>
        <div className={u.grid}>
          {system.map((t, i) => (
            <Reveal key={t.title} variant="zoom" delay={i * 110}>
              <article className={`${u.card} ${u.lift}`}>
                <span className={u.icon}>{t.icon}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={u.section}>
        <Reveal variant="up"><h2 className={u.h2}>スタッフに聞きました</h2></Reveal>
        <div className={u.faq}>
          {faqs.map((f, i) => (
            <Reveal key={f.q} variant="up" delay={i * 100}>
              <details className={u.faqItem}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={u.section}>
        <div className={u.cta}>
          <Reveal variant="zoom">
            <div className={u.ctaMain}>
              <span className={u.ctaBlob} aria-hidden="true" />
              <h2>このチームで、<br />一緒に働きませんか。</h2>
              <p>見学・カジュアル面談だけでも歓迎です。直行直帰・時短・週3日パートなど、働き方も相談できます。</p>
            </div>
          </Reveal>
          <div className={u.ctaSide}>
            <Reveal variant="left" delay={120}>
              <Link href="/hp/nursing/recruit/" className={`${u.ctaLink} ${u.ctaLinkDark} ${u.lift}`}>採用情報を見る<span>↗</span></Link>
            </Reveal>
            <Reveal variant="left" delay={220}>
              <Link href="/hp/nursing/b/services/" className={`${u.ctaLink} ${u.lift}`}>サービスを見る<span>↗</span></Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
