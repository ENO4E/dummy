import type { Metadata } from "next";
import Link from "next/link";
import s from "../a.module.css";
import u from "../sub.module.css";
import DummyPhoto, { type Tone } from "../../_shared/DummyPhoto";
import Reveal from "../../../_shared/Reveal";
import { Rule, VerticalTitle, slow } from "../parts";
import { services, station } from "../../_shared/data";

export const metadata: Metadata = { title: "できること | A案 Editorial" };

// 各サービスの詳しい内容（デモ用の架空の文言）
const details: { items: string[]; photo: string; tone: Tone; forWhom: string }[] = [
  {
    items: ["点滴・注射の管理", "胃ろう・カテーテルの管理", "床ずれ（褥瘡）の予防と処置", "お薬の確認・整理", "在宅酸素・人工呼吸器の管理"],
    photo: "血圧を測る看護師",
    tone: "sand",
    forWhom: "退院したばかりの方、医療機器を使いながらご自宅で過ごしたい方に。",
  },
  {
    items: ["歩く・立つ・座るの練習", "手すりや段差など住まいの助言", "飲み込み（嚥下）の練習", "近所への散歩・外出の練習"],
    photo: "リビングでリハビリの様子",
    tone: "peach",
    forWhom: "台所に立ちたい、自分でお手洗いに行きたい。そんな目標がある方に。",
  },
  {
    items: ["痛みや苦しさをやわらげるケア", "ご家族の不安や疲れの相談", "24時間いつでも連絡できる体制", "主治医・ケアマネジャーとの連携"],
    photo: "ご家族と笑い合う時間",
    tone: "rose",
    forWhom: "最期の時間を、住み慣れた家で過ごしたいと願う方とご家族に。",
  },
  {
    items: ["医療的ケア児の在宅ケア", "成長・発達や育児の相談", "服薬と生活リズムの支え", "学校や地域とのつなぎ"],
    photo: "お子さんの手を取る看護師",
    tone: "apricot",
    forWhom: "お子さんの医療的ケアや、こころの不調と向き合うご家庭に。",
  },
];

// ある日の訪問（デモ用の例示）
const visit = [
  { time: "00:00", title: "到着・ごあいさつ", text: "玄関先で今日の様子をうかがい、手を洗ってからお部屋へ。いつもと違うところがないか、表情や声の調子にも目を配ります。" },
  { time: "00:10", title: "体調の確認", text: "血圧・脈・体温・呼吸の状態を測り、前回からの変化を確かめます。気になる点は、その場で主治医に相談します。" },
  { time: "00:20", title: "ケア・リハビリ", text: "処置や清拭、入浴の介助、関節を動かす運動など、計画に沿ったケアを行います。ご本人のペースを何より大切にします。" },
  { time: "00:50", title: "記録とご家族への共有", text: "記録はタブレットでその場で。ご家族には、今日の様子と次回までに気をつけることを、わかりやすくお伝えします。" },
];

const insurance = [
  {
    title: "医療保険",
    rows: [
      ["対象", "主治医が訪問看護を必要と認めた方。年齢を問いません"],
      ["回数", "原則として週3回まで。病状により毎日の訪問も可能です"],
      ["窓口", "主治医・病院の地域連携室、または当ステーションへ"],
    ],
  },
  {
    title: "介護保険",
    rows: [
      ["対象", "要支援・要介護の認定を受けている方"],
      ["回数", "ケアプランに沿って、必要な回数を組み立てます"],
      ["窓口", "担当のケアマネジャー、または当ステーションへ"],
    ],
  },
];

export default function DesignAServices() {
  return (
    <>
      <section className={u.pageHero}>
        <VerticalTitle lines={["暮らしの中で、", "看護をする。"]} className={u.pageTitle} />
        <div className={u.pageArt}>
          <Reveal variant="clip" delay={200} style={{ transitionDuration: "1.8s" }}>
            <DummyPhoto label="窓辺で利用者さんと話す看護師" tone="sand" className={u.pagePhoto} />
          </Reveal>
          <span className={u.frameLine} aria-hidden="true" />
        </div>
        <Reveal variant="fade" delay={900} style={slow} className={u.pageSide}>
          <p className={u.crumb}><Link href="/hp/nursing/a/">トップ</Link>　/　できること</p>
          <p className={u.kicker}>Services</p>
          <p className={u.lead}>
            病院で受けていたケアの多くは、ご自宅でも続けられます。看護師とリハビリ職が、主治医・ケアマネジャーと連携しながら、その人の暮らしに合ったケアを組み立てます。
          </p>
        </Reveal>
      </section>

      <section className={u.section}>
        <Rule />
        <p className={s.num} style={{ marginTop: 40 }}>01 — Introduction</p>
        <div className={u.twoCol}>
          <Reveal variant="fade" style={slow}>
            <h2 className={s.h2}>処置の正確さと、<br />暮らしのリズムと。</h2>
          </Reveal>
          <Reveal variant="up" delay={300} style={slow}>
            <p>訪問看護では、医療的な処置だけでなく、食事や睡眠、お風呂、外出といった毎日の営みまでを看護の対象と考えます。</p>
            <p>ご本人が「こう暮らしたい」と思う姿を最初にうかがい、そこから逆算してケアの内容と訪問の回数を決めていきます。</p>
          </Reveal>
        </div>
      </section>

      <section className={u.section}>
        <Rule />
        <p className={s.num} style={{ marginTop: 40 }}>02 — Four kinds of care</p>
        <Reveal variant="fade" style={slow}>
          <h2 className={s.h2}>四つのケア</h2>
        </Reveal>
        {services.map((v, i) => {
          const d = details[i];
          return (
            <div key={v.no}>
              <article className={`${u.spread} ${i % 2 ? u.spreadRev : ""}`}>
                <Reveal variant="clip" style={{ transitionDuration: "1.6s" }}>
                  <DummyPhoto label={d.photo} tone={d.tone} className={u.spreadPhoto} />
                </Reveal>
                <Reveal variant="fade" delay={300} style={slow} className={u.spreadText}>
                  <span className={u.spreadNo}>{v.no}</span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                  <ul className={u.items}>
                    {d.items.map((it) => <li key={it}>{it}</li>)}
                  </ul>
                  <p className={u.forWhom}>{d.forWhom}</p>
                </Reveal>
              </article>
              <Rule delay={200} />
            </div>
          );
        })}
      </section>

      <section className={u.section}>
        <Rule />
        <p className={s.num} style={{ marginTop: 40 }}>03 — A visit</p>
        <div className={u.twoCol}>
          <Reveal variant="fade" style={slow}>
            <h2 className={s.h2}>ある日の訪問、<br />六十分のこと。</h2>
            <p>一回の訪問はおよそ30〜90分。ここでは、60分の訪問の流れを例にご紹介します（内容はデモ用の例示です）。</p>
          </Reveal>
          <ol className={u.timeline}>
            {visit.map((v, i) => (
              <li key={v.time}>
                <Reveal variant="up" delay={i * 200} style={slow}>
                  <time>{v.time}</time>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${u.section} ${u.sectionLast}`}>
        <Rule />
        <p className={s.num} style={{ marginTop: 40 }}>04 — Insurance</p>
        <Reveal variant="fade" style={slow}>
          <h2 className={s.h2}>使える保険のこと</h2>
        </Reveal>
        <div className={u.compare}>
          {insurance.map((c, i) => (
            <Reveal key={c.title} variant="up" delay={i * 250} style={slow} className={u.compareCol}>
              <h3>{c.title}</h3>
              <dl className={u.dl}>
                {c.rows.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
        <p className={u.note}>※ どちらの保険が使えるかは、ご病状や認定の有無で変わります。お気軽にご相談ください。</p>
      </section>

      <section className={u.cta}>
        <svg className={u.ctaSeal} viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <path id="a-cta-seal" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
          </defs>
          <text>
            <textPath href="#a-cta-seal">HOME NURSING STATION · LUMINA · CARE AT HOME ·</textPath>
          </text>
        </svg>
        <Reveal variant="fade" style={slow}>
          <p className={u.kicker}>Contact</p>
          <h2 className={u.ctaTitle}>まずは、お電話で<br />お話をお聞かせください。</h2>
          <p className={u.ctaTel}>{station.tel}</p>
          <p className={u.ctaHours}>{station.hours}</p>
          <div className={u.ctaLinks}>
            <Link href="/hp/nursing/a/about/" className={u.ghost}>ステーション案内</Link>
            <Link href="/hp/nursing/a/#flow" className={u.ghost}>ご利用の流れ</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
