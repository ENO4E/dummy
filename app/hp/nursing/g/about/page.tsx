import type { Metadata } from "next";
import Link from "next/link";
import s from "../g.module.css";
import Reveal from "../../../_shared/Reveal";
import { station } from "../../_shared/data";
import { Bubble, Contact, Icon, type IconName, Orbs, Photo } from "../parts";

export const metadata: Metadata = { title: "ステーション案内 | G案 Pastel Gradient" };

const values: { icon: IconName; title: string; text: string; tone: string }[] = [
  { icon: "home", title: "おうちが主役", text: "病院のやり方ではなく、その家の暮らし方に合わせます。", tone: "toneLav" },
  { icon: "chat", title: "なんでも話せる", text: "小さな「気になる」を、気軽に言える関係をつくります。", tone: "toneMint" },
  { icon: "clock", title: "いつでもつながる", text: "夜も休日も、24時間の連絡体制で支えます。", tone: "toneSky" },
];

const info = [
  { k: "事業所名", v: station.name },
  { k: "所在地", v: station.address },
  { k: "電話", v: station.tel },
  { k: "営業時間", v: station.hours },
  { k: "訪問エリア", v: station.area },
];

const clientVoices = [
  { img: "client-grandma", name: "Tさま（80代）", text: "看護師さんが来る日は、朝からちょっとおしゃれしちゃうの。", tone: "lav" as const },
  { img: "client-grandpa", name: "Kさま（80代）", text: "手すりの場所まで考えてくれて、また庭に出られるようになったよ。", tone: "mint" as const },
];

export default function DesignGAbout() {
  return (
    <>
      <section className={s.pageHero}>
        <Orbs />
        <div className={s.heroText}>
          <p className={s.chip}><span className={s.chipDot} />About</p>
          <h1 className={s.pageTitle}>まちの<span className={s.grad}>保健室</span>みたいな<br />ステーションです。</h1>
          <p className={s.heroLead}>ふらっと相談できて、必要なときはすぐ駆けつける。タックス訪問看護ステーションは、そんな存在を目指しています。</p>
        </div>
        <div className={s.pageArt}>
          <Photo src="scene-consult" alt="ご家族と相談する看護師" className={s.pagePhoto} pos="50% 40%" />
          <Bubble className={s.pb1} tone="sky">相談だけでもOK</Bubble>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.message}>
          <Reveal variant="zoom" className={s.messageArt}>
            <Photo src="staff-manager" alt="管理者の看護師" className={s.messagePhoto} pos="50% 28%" />
            <Bubble className={s.messageBubble} tone="mint" tail="right">管理者です！</Bubble>
          </Reveal>
          <Reveal delay={150}>
            <p className={s.en}>Message</p>
            <h2 className={s.h2}>「家に帰りたい」を、<br />チームで叶える。</h2>
            <p className={s.body}>病気や障がいがあっても、住み慣れた家で、自分らしく暮らしたい。その想いを、看護とリハビリの力で支えるのが私たちの仕事です。</p>
            <p className={s.body}>若いスタッフも多く、新しい道具や仕組みもどんどん取り入れています。どんな小さなことでも、気軽に声をかけてください。</p>
            <p className={s.sign}>管理者・看護師　サンプル 花子</p>
          </Reveal>
        </div>
      </section>

      <section className={`${s.section} ${s.soft}`}>
        <Reveal className={s.head}>
          <p className={s.en}>Our Values</p>
          <h2 className={s.h2}>大切にしている3つのこと</h2>
        </Reveal>
        <div className={s.values}>
          {values.map((v, i) => (
            <Reveal key={v.title} variant="zoom" delay={i * 140}>
              <div className={`${s.sticker} ${s[v.tone]}`}>
                <span className={s.cardIcon}><Icon name={v.icon} /></span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <Reveal className={s.head}>
          <p className={s.en}>Voices</p>
          <h2 className={s.h2}>ご利用者さんの声</h2>
        </Reveal>
        <div className={s.cvoices}>
          {clientVoices.map((v, i) => (
            <Reveal key={v.name} variant={i ? "right" : "left"} delay={i * 150} className={s.cvoice}>
              <Photo src={v.img} alt={v.name} className={s.cvoicePhoto} pos="50% 30%" />
              <div>
                <Bubble tone={v.tone} className={s.cvoiceBubble}>{v.text}</Bubble>
                <small>{v.name}</small>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${s.section} ${s.soft}`}>
        <div className={s.twoCol}>
          <Reveal>
            <p className={s.en}>Office</p>
            <h2 className={s.h2}>ステーション概要</h2>
            <dl className={s.info}>
              {info.map((r) => (
                <div key={r.k}>
                  <dt>{r.k}</dt>
                  <dd>{r.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={150} variant="zoom">
            <div className={s.map} role="img" aria-label="訪問エリアのイメージ地図">
              <span className={`${s.mapBlob} ${s.mapB1}`}>サンプル区</span>
              <span className={`${s.mapBlob} ${s.mapB2}`}>デモ市</span>
              <span className={s.mapPin}>T</span>
              <Bubble className={s.mapBubble} tone="white">ここにいます</Bubble>
            </div>
            <p className={s.note}>※地図はイメージです</p>
          </Reveal>
        </div>
        <p className={s.more}><Link href="/hp/nursing/recruit/" className={`${s.puffy} ${s.puffyWhite}`}>採用情報を見る →</Link></p>
      </section>

      <Contact tel={station.tel} hours={station.hours} />
    </>
  );
}
