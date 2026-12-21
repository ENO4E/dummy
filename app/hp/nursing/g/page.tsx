import type { Metadata } from "next";
import Link from "next/link";
import s from "./g.module.css";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";
import { flow, news, services, station, voices } from "../_shared/data";
import { Bubble, Contact, Icon, type IconName, Orbs, Photo, StickerBelt } from "./parts";

export const metadata: Metadata = { title: "G案 Pastel Gradient" };

const svcIcons: IconName[] = ["drop", "walk", "heart", "star"];
const svcTones = ["toneLav", "toneMint", "toneSky", "tonePink"];

const nums = [
  { to: 24, unit: "h", label: "いつでもつながる電話" },
  { to: 18, unit: "人", label: "看護師・リハビリ職" },
  { to: 30, unit: "分", label: "最短でお伺い（エリア内）" },
];

const staffImgs = ["staff-nurse1", "staff-pt", "staff-nurse2"];

// ご利用までの流れを、チャットのやりとりで見せる（文言は架空）
const asks = [
  "退院する父のことで相談したいんですが…",
  "家に来てもらえるんですか？",
  "お医者さんに何か頼むんですか？",
  "いつから来てもらえますか？",
];

export default function DesignG() {
  return (
    <>
      <section className={s.hero}>
        <Orbs />
        <div className={s.heroText}>
          <p className={s.chip}><span className={s.chipDot} />はじめての訪問看護でも大丈夫</p>
          <h1 className={s.heroTitle}>
            おうちに、<br />
            <span className={s.grad}>看護師</span>が来る。<br />
            <small>それって、けっこう安心。</small>
          </h1>
          <p className={s.heroLead}>
            点滴やお薬の管理、リハビリ、ご家族の相談まで。看護師と療法士が、あなたのおうちに伺います。むずかしい手続きも、ぜんぶ一緒に。
          </p>
          <div className={s.heroBtns}>
            <a href="#contact" className={s.puffy}>相談してみる</a>
            <Link href="/hp/nursing/g/services/" className={`${s.puffy} ${s.puffyWhite}`}>サービスを見る</Link>
          </div>
        </div>
        <div className={s.heroArt}>
          <Photo src="staff-nurse1" alt="笑顔の訪問看護師" className={s.heroMain} pos="50% 28%" />
          <Photo src="staff-pt" alt="理学療法士" className={s.heroSub} pos="50% 26%" />
          <Bubble className={s.hb1}>体調、どうですか？</Bubble>
          <Bubble className={s.hb2} tone="mint" tail="right">点滴もおうちでOK</Bubble>
          <Bubble className={s.hb3} tone="lav">24時間つながる</Bubble>
          <span className={s.sparkle} aria-hidden="true" />
          <span className={`${s.sparkle} ${s.sparkle2}`} aria-hidden="true" />
        </div>
      </section>

      <StickerBelt words={["医療的ケア", "リハビリ", "ターミナルケア", "小児の訪問", "こころのケア", "24時間対応", "ご家族の相談", "医療保険・介護保険"]} />

      <section className={s.section}>
        <div className={s.nums}>
          {nums.map((n, i) => (
            <Reveal key={n.label} variant="zoom" delay={i * 140}>
              <div className={`${s.num} ${s[svcTones[i]]}`}>
                <strong><CountUp to={n.to} /><small>{n.unit}</small></strong>
                <span>{n.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <p className={s.note}>※数値はデモ用の例示です</p>
      </section>

      <section id="services" className={s.section}>
        <Reveal className={s.head}>
          <p className={s.en}>Services</p>
          <h2 className={s.h2}>おうちで、できること</h2>
        </Reveal>
        <div className={s.cards}>
          {services.map((v, i) => (
            <Reveal key={v.no} delay={i * 110}>
              <article className={`${s.card} ${s[svcTones[i]]}`}>
                <span className={s.cardIcon}><Icon name={svcIcons[i]} /></span>
                <span className={s.cardNo}>{v.no}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <p className={s.more}><Link href="/hp/nursing/g/services/" className={`${s.puffy} ${s.puffyWhite}`}>くわしく見る →</Link></p>
      </section>

      <section className={`${s.section} ${s.soft}`}>
        <Reveal className={s.head}>
          <p className={s.en}>Staff</p>
          <h2 className={s.h2}>こんな人たちが伺います</h2>
        </Reveal>
        <div className={s.peek}>
          {voices.map((v, i) => (
            <Reveal key={v.name} delay={i * 140}>
              <figure className={s.peekCard}>
                <Bubble className={s.peekBubble} tone={(["white", "mint", "lav"] as const)[i]}>{v.text}</Bubble>
                <Photo src={staffImgs[i]} alt={v.name} className={s.peekPhoto} pos="50% 26%" />
                <figcaption><strong>{v.name}</strong><small>{v.years}</small></figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className={s.more}><Link href="/hp/nursing/g/staff/" className={`${s.puffy} ${s.puffyWhite}`}>スタッフをもっと見る →</Link></p>
      </section>

      <section id="flow" className={s.section}>
        <Reveal className={s.head}>
          <p className={s.en}>Flow</p>
          <h2 className={s.h2}>相談から訪問まで</h2>
        </Reveal>
        <div className={s.chat}>
          {flow.map((f, i) => (
            <div key={f.step} className={s.chatPair}>
              <Reveal variant="left" className={s.chatAsk}>
                <span className={s.chatAvatar} aria-hidden="true">家</span>
                <p>{asks[i]}</p>
              </Reveal>
              <Reveal variant="right" delay={250} className={s.chatAnswer}>
                <p>
                  <b>{f.step}・{f.title}</b>
                  {f.text}
                </p>
                <span className={`${s.chatAvatar} ${s.chatAvatarL}`} aria-hidden="true">L</span>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className={`${s.section} ${s.soft}`}>
        <div className={s.twoCol}>
          <Reveal>
            <p className={s.en}>News</p>
            <h2 className={s.h2}>お知らせ</h2>
            <ul className={s.news}>
              {news.map((n) => (
                <li key={n.title}>
                  <span className={s.newsTag}>{n.label}</span>
                  <time>{n.date}</time>
                  <p>{n.title}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={150} variant="zoom">
            <Link href="/hp/nursing/g/about/" className={s.promo}>
              <Photo src="scene-team" alt="ステーションのスタッフ" className={s.promoPhoto} pos="50% 35%" />
              <span className={s.promoText}>ステーションのこと<b>About →</b></span>
            </Link>
            <Link href="/hp/nursing/recruit/" className={`${s.promo} ${s.promoRecruit}`}>
              <Icon name="star" />
              <span className={s.promoText}>いっしょに働く仲間を募集中<b>Recruit →</b></span>
            </Link>
          </Reveal>
        </div>
      </section>

      <Contact tel={station.tel} hours={station.hours} />
    </>
  );
}
