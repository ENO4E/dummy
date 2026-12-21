import type { Metadata } from "next";
import Link from "next/link";
import s from "./f.module.css";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";
import { flow, news, services, station } from "../_shared/data";
import { Contact, Icon, type IconName, Leaf, Pattern, Photo, Sprig } from "./parts";

export const metadata: Metadata = { title: "F案 Nordic Natural" };

const svcIcons: IconName[] = ["drop", "walk", "candle", "sprout"];

const values: { icon: IconName; title: string; text: string }[] = [
  { icon: "home", title: "暮らしのペースで", text: "決まった手順より、その方の一日のリズムを大切にします。" },
  { icon: "hand", title: "ていねいな手当て", text: "急がず、目を見て、触れて。小さな変化を見逃しません。" },
  { icon: "chat", title: "家族ごと支える", text: "介護する方の疲れや不安も、看護の大事な仕事です。" },
];

const stats = [
  { to: 18, unit: "名", label: "看護師・リハビリ職" },
  { to: 120, unit: "名", label: "ご利用者さま" },
  { to: 1400, unit: "件", label: "ひと月の訪問" },
  { to: 24, unit: "時間", label: "緊急時の連絡体制" },
];

const clientVoices = [
  { img: "client-grandma", name: "サンプル区 Tさま（80代）", text: "毎週来てくれる看護師さんとのお茶の時間が楽しみです。体のことも、気軽に聞けるようになりました。" },
  { img: "client-grandpa", name: "デモ市 Kさま（80代）", text: "退院するときは不安でしたが、家の手すりの位置まで一緒に考えてもらい、今は庭いじりもしています。" },
];

export default function DesignF() {
  return (
    <>
      <section className={s.hero}>
        <div className={s.heroText}>
          <p className={s.eyebrow}>Home Nursing ・ since 2014</p>
          <h1 className={s.heroTitle}>
            <span className={s.heroLine}>いつもの部屋で、</span>
            <span className={s.heroLine}>いつもの暮らしを。</span>
          </h1>
          <p className={s.heroLead}>
            看護師とリハビリの専門職が、ご自宅に伺います。窓から差す光、使い慣れた椅子、家族の声。そのままの暮らしの中で、からだとこころを支える訪問看護ステーションです。
          </p>
          <div className={s.heroBtns}>
            <a href="#contact" className={s.btn}>ご相談・お問い合わせ</a>
            <Link href="/hp/nursing/f/services/" className={s.btnGhost}>サービスを見る</Link>
          </div>
        </div>
        <div className={s.heroArt}>
          <span className={s.sun} aria-hidden="true" />
          <Photo src="staff-nurse1" alt="笑顔の訪問看護師" className={s.heroArch} pos="50% 28%" />
          <Photo src="client-grandma" alt="ご利用者の女性" className={s.heroRound} pos="50% 30%" />
          <Sprig className={s.heroSprig1} />
          <Sprig className={s.heroSprig2} />
          <p className={s.heroBadge}>
            <Icon name="clock" />
            <span>緊急時は<br />24時間対応</span>
          </p>
          <span className={s.shelf} aria-hidden="true" />
        </div>
      </section>

      <Pattern />

      <section className={s.section}>
        <div className={s.values}>
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 140} className={s.value}>
              <Icon name={v.icon} />
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="services" className={`${s.section} ${s.linen}`}>
        <Reveal>
          <p className={s.eyebrow}>Services</p>
          <h2 className={s.h2}>おうちで受けられるケア</h2>
        </Reveal>
        <div className={s.cards}>
          {services.map((v, i) => (
            <Reveal key={v.no} delay={i * 120}>
              <article className={s.card}>
                <span className={s.cardNo}>{v.no}</span>
                <Icon name={svcIcons[i]} className={s.cardIcon} />
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <p className={s.more}>
          <Link href="/hp/nursing/f/services/" className={s.moreLink}>サービスの詳しい内容 <span aria-hidden="true">→</span></Link>
        </p>
      </section>

      <section className={s.section}>
        <div className={s.split}>
          <Reveal variant="left" className={s.splitArt}>
            <Photo src="scene-visit" alt="ご自宅でご利用者と話す看護師" className={s.wide} pos="50% 40%" />
            <Leaf className={s.splitLeaf} />
          </Reveal>
          <Reveal variant="right" delay={150} className={s.splitText}>
            <p className={s.eyebrow}>Our Visit</p>
            <h2 className={s.h2}>お茶を一杯いただくくらいの、<br />ちょうどいい距離で。</h2>
            <p>
              訪問の時間は30〜90分。血圧や体温を測り、お薬や傷の様子を確かめ、必要な処置をします。それから、最近うれしかったことを少しだけ。ご本人の言葉に耳を傾けることも、私たちは看護だと考えています。
            </p>
            <ul className={s.checks}>
              <li>主治医・ケアマネジャーと毎月の情報共有</li>
              <li>担当者を決めて、顔なじみの関係に</li>
              <li>記録はご家族も見られるノートで共有</li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className={s.stats}>
        {stats.map((v, i) => (
          <Reveal key={v.label} delay={i * 100} className={s.stat}>
            <strong>
              <CountUp to={v.to} />
              <small>{v.unit}</small>
            </strong>
            <span>{v.label}</span>
          </Reveal>
        ))}
        <p className={s.statsNote}>※数値はデモ用の例示です</p>
      </section>

      <section className={s.section}>
        <Reveal>
          <p className={s.eyebrow}>Voices</p>
          <h2 className={s.h2}>ご利用者さまの声</h2>
        </Reveal>
        <div className={s.voices}>
          {clientVoices.map((v, i) => (
            <Reveal key={v.name} delay={i * 160} variant={i ? "right" : "left"}>
              <figure className={s.voice}>
                <Photo src={v.img} alt={v.name} className={s.voicePhoto} pos="50% 30%" />
                <blockquote>
                  <p>{v.text}</p>
                  <cite>{v.name}</cite>
                </blockquote>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="flow" className={`${s.section} ${s.linen}`}>
        <Reveal>
          <p className={s.eyebrow}>Flow</p>
          <h2 className={s.h2}>ご利用までの流れ</h2>
        </Reveal>
        <ol className={s.flow}>
          {flow.map((v, i) => (
            <li key={v.step}>
              <Reveal delay={i * 160} className={s.flowItem}>
                <span className={s.flowDot}>{i + 1}</span>
                <small>{v.step}</small>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.section}>
        <div className={s.twoCol}>
          <Reveal>
            <p className={s.eyebrow}>News</p>
            <h2 className={s.h2}>お知らせ</h2>
            <ul className={s.news}>
              {news.map((n) => (
                <li key={n.title}>
                  <time>{n.date}</time>
                  <span className={s.tag}>{n.label}</span>
                  <p>{n.title}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={150}>
            <Link href="/hp/nursing/f/about/" className={s.aboutCard}>
              <Photo src="scene-team" alt="ステーションのスタッフ" className={s.aboutCardPhoto} pos="50% 35%" />
              <span className={s.aboutCardText}>
                <small>About</small>
                ステーションと、スタッフのこと
                <span aria-hidden="true">→</span>
              </span>
            </Link>
            <Link href="/hp/nursing/recruit/" className={s.recruitCard}>
              <Leaf className={s.recruitLeaf} />
              <span>
                <small>Recruit</small>
                一緒に働く看護師・療法士を募集しています
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <Contact tel={station.tel} hours={station.hours} />
    </>
  );
}
