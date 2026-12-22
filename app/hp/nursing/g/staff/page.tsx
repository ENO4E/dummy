import type { Metadata } from "next";
import Link from "next/link";
import s from "../g.module.css";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import { day, station } from "../../_shared/data";
import { Bubble, Contact, Orbs, Photo } from "../parts";

export const metadata: Metadata = { title: "スタッフ | G案 Pastel Gradient" };

// スタッフ紹介（架空の人物・デモ用の文言）
const staff = [
  { img: "staff-manager", role: "管理者・看護師", name: "サンプル 花子", say: "迷ったら、まず電話して！", tags: ["在宅歴15年", "お看取り", "コーヒー好き"], tone: "toneLav" },
  { img: "staff-nurse1", role: "看護師", name: "デモ 由紀", say: "お庭の話、聞かせてください", tags: ["入職3年目", "褥瘡ケア", "園芸"], tone: "toneMint" },
  { img: "staff-nurse2", role: "看護師", name: "テスト 健太", say: "こどもの「できた」が好き", tags: ["小児担当", "元NICU", "サッカー"], tone: "toneSky" },
  { img: "staff-pt", role: "理学療法士", name: "ダミー 綾", say: "台所に立つのもリハビリです", tags: ["PT歴12年", "住宅改修", "パン作り"], tone: "tonePink" },
];

const team = [
  { to: 12, unit: "人", label: "看護師" },
  { to: 5, unit: "人", label: "PT・OT" },
  { to: 9, unit: "年", label: "平均の臨床経験" },
  { to: 4, unit: "件", label: "1日の訪問（平均）" },
];

export default function DesignGStaff() {
  return (
    <>
      <section className={s.pageHero}>
        <Orbs />
        <div className={s.heroText}>
          <p className={s.chip}><span className={s.chipDot} />Staff</p>
          <h1 className={s.pageTitle}>はじめまして、<br /><span className={s.grad}>タックス</span>のメンバーです。</h1>
          <p className={s.heroLead}>病院から来た看護師、こどもが得意な看護師、暮らしを見るリハビリの先生。いろんな得意を持ったメンバーが、チームで伺います。</p>
        </div>
        <div className={s.pageArt}>
          <Photo src="scene-team" alt="スタッフ3人" className={s.pagePhoto} pos="50% 35%" />
          <Bubble className={s.pb1} tone="white">よろしくね！</Bubble>
          <Bubble className={s.pb2} tone="mint" tail="right">チームで伺います</Bubble>
        </div>
      </section>

      <section className={s.section}>
        <Reveal className={s.head}>
          <p className={s.en}>Members</p>
          <h2 className={s.h2}>メンバー紹介</h2>
        </Reveal>
        <div className={s.members}>
          {staff.map((m, i) => (
            <Reveal key={m.name} delay={i * 110}>
              <figure className={`${s.member} ${s[m.tone]}`}>
                <Photo src={m.img} alt={m.role} className={s.memberPhoto} pos="50% 26%" />
                <Bubble className={s.memberBubble} tone="white">{m.say}</Bubble>
                <figcaption>
                  <small>{m.role}</small>
                  <strong>{m.name}</strong>
                  <ul className={s.pills}>{m.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className={s.note}>※スタッフはすべて架空の人物です</p>
      </section>

      <section className={`${s.section} ${s.soft}`}>
        <Reveal className={s.head}>
          <p className={s.en}>Team</p>
          <h2 className={s.h2}>チームを数字で</h2>
        </Reveal>
        <div className={s.nums4}>
          {team.map((n, i) => (
            <Reveal key={n.label} variant="zoom" delay={i * 120}>
              <div className={`${s.num} ${s[["toneLav", "toneMint", "toneSky", "tonePink"][i]]}`}>
                <strong><CountUp to={n.to} /><small>{n.unit}</small></strong>
                <span>{n.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <p className={s.note}>※数値はデモ用の例示です</p>
      </section>

      <section className={s.section}>
        <Reveal className={s.head}>
          <p className={s.en}>A Day</p>
          <h2 className={s.h2}>看護師の1日</h2>
        </Reveal>
        <ol className={s.timeline}>
          {day.map((d, i) => (
            <li key={d.time}>
              <Reveal variant={i % 2 ? "right" : "left"} className={s.tlItem}>
                <span className={s.tlTime}>{d.time}</span>
                <div className={s.tlBody}>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${s.section} ${s.soft}`}>
        <div className={s.recruitBanner}>
          <Orbs />
          <Reveal variant="left" className={s.recruitText}>
            <p className={s.en}>Join us</p>
            <h2 className={s.h2}>あなたも、タックスの仲間に。</h2>
            <p>訪問看護がはじめての方も、ブランクのある方も歓迎。同行訪問でひとり立ちまで伴走します。</p>
            <Link href="/hp/nursing/recruit/" className={s.puffy}>採用情報を見る</Link>
          </Reveal>
          <Reveal variant="right" delay={150}>
            <Photo src="staff-nurse2" alt="看護師" className={s.recruitPhoto} pos="50% 26%" />
          </Reveal>
        </div>
      </section>

      <Contact tel={station.tel} hours={station.hours} />
    </>
  );
}
