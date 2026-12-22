import type { Metadata } from "next";
import Link from "next/link";
import s from "./h.module.css";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";
import Paint from "./Paint";
import { Brush, Contact, PaintedImg, Petals, Ribbon, Title, Wash } from "./parts";
import { flow, news, services, voices } from "../_shared/data";

export const metadata: Metadata = { title: "H案 Watercolor" };

const svcArt = [
  { color: "var(--peach)", icon: "M12 30c0-10 8-18 18-18s18 8 18 18-8 18-18 18M30 20v20M20 30h20" },
  { color: "var(--sage)", icon: "M14 46c6-14 12-22 16-22s8 8 16 22M30 24a6 6 0 1 0 0-12 6 6 0 0 0 0 12" },
  { color: "var(--rose)", icon: "M30 48S12 36 12 24a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 12-18 24-18 24Z" },
  { color: "var(--ochre)", icon: "M18 40a12 12 0 1 1 24 0M30 28a7 7 0 1 0 0-14 7 7 0 0 0 0 14M12 48h36" },
];

const numbers = [
  { to: 24, unit: "時間", label: "いつでも電話がつながる", color: "var(--peach)" },
  { to: 18, unit: "名", label: "看護師・リハビリ職", color: "var(--sage)" },
  { to: 1240, unit: "件", label: "ひと月の訪問（例）", color: "var(--rose)" },
  { to: 9, unit: "年目", label: "この町で訪問看護を", color: "var(--ochre)" },
];

const team = [
  { src: "/images/nursing-real/staff-nurse1.svg", role: "看護師", name: "Aさん", note: "お話好き。季節の花に詳しい" },
  { src: "/images/nursing-real/staff-pt.svg", role: "理学療法士", name: "Bさん", note: "散歩のリハビリが得意" },
  { src: "/images/nursing-real/staff-nurse2.svg", role: "看護師", name: "Dさん", note: "小児の在宅ケアを担当" },
];

export default function DesignH() {
  return (
    <>
      {/* ヒーロー：水彩がにじみ広がり、見出しが一行ずつ浮かぶ */}
      <section className={s.hero}>
        <Wash color="var(--peach)" className={`${s.heroWash} ${s.hw1}`} />
        <Wash color="var(--ochre)" className={`${s.heroWash} ${s.hw2}`} />
        <Wash color="var(--sage)" className={`${s.heroWash} ${s.hw3}`} />
        <Wash color="var(--rose)" className={`${s.heroWash} ${s.hw4}`} />
        <Petals />
        <div className={s.heroText}>
          <p className={s.heroEn}>a little visit, a warm day.</p>
          <h1 className={s.heroTitle}>
            <span className={s.inkLine} style={{ animationDelay: "400ms" }}>住み慣れた家で、</span>
            <span className={s.inkLine} style={{ animationDelay: "800ms" }}>その人らしい</span>
            <span className={s.inkLine} style={{ animationDelay: "1200ms" }}>一日を。</span>
          </h1>
          <svg className={s.heroStroke} viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true" style={{ filter: "url(#hRough)" }}>
            <path d="M4 15 C 50 6, 95 20, 150 12 S 250 6, 296 13" pathLength={1} />
          </svg>
          <p className={s.heroLead}>
            看護師とリハビリの専門職が、ご自宅に伺います。病気や障がいがあっても、季節を感じながら、いつもの台所といつもの窓辺で過ごせるように。タックス訪問看護ステーションは、暮らしの色を大切にする訪問看護です。
          </p>
          <div className={s.heroBtns}>
            <Link href="/hp/nursing/h/#contact" className={s.btn}>相談してみる</Link>
            <Link href="/hp/nursing/h/services/" className={s.btnGhost}>できることを見る</Link>
          </div>
        </div>
        <div className={s.heroArt}>
          <PaintedImg
            src="/images/nursing-real/scene-visit.svg"
            alt="ご自宅で看護師とご利用者が話している様子（イメージ・架空の人物）"
            seed={11}
            className={s.heroImg}
            pos="50% 40%"
          />
          <p className={s.note}>
            <span>きょうも、</span>
            <span>いってきます。</span>
            <svg viewBox="0 0 80 40" aria-hidden="true"><path d="M4 6 C 30 4, 56 14, 70 34 M60 30 l10 4 l-2 -11" pathLength={1} /></svg>
          </p>
        </div>
      </section>

      <Ribbon words={["ゆっくり", "ていねいに", "いつもの暮らしを", "季節とともに", "24時間あんしん", "ご家族といっしょに"]} />

      {/* はじめに */}
      <section className={s.intro}>
        <Reveal variant="fade" className={s.introInner}>
          <p className={s.introHand}>はじめまして、タックスです。</p>
          <p>
            病院の白い天井ではなく、見慣れた天井を見上げて目を覚ます。好きな器でお茶を飲む。そんな「あたりまえ」を、できるだけ長く続けてほしい。私たちはそう願って、毎日いろいろなお宅に伺っています。
          </p>
          <Paint className={s.introBrush}><Brush color="var(--sage)" /></Paint>
        </Reveal>
      </section>

      {/* できること：カードに水彩があふれるホバー */}
      <section className={s.section} id="services">
        <Title en="What we do">おうちで、できること</Title>
        <div className={s.svcGrid}>
          {services.map((v, i) => (
            <Reveal key={v.no} delay={i * 120} variant="up">
              <Link href="/hp/nursing/h/services/" className={s.svcCard} style={{ ["--c" as string]: svcArt[i].color }}>
                <span className={s.svcFlood} aria-hidden="true" style={{ filter: "url(#hBleed)" }} />
                <svg className={s.svcIcon} viewBox="0 0 60 60" aria-hidden="true"><path d={svcArt[i].icon} /></svg>
                <span className={s.svcNo}>{v.no}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
                <span className={s.svcMore}>くわしく<i>→</i></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 数字：にじんだ円の中で数え上がる */}
      <section className={`${s.section} ${s.tinted}`}>
        <Title en="In numbers" color="var(--sage)" center>数字で見るタックス</Title>
        <div className={s.numGrid}>
          {numbers.map((n, i) => (
            <Paint key={n.label} className={s.num} style={{ transitionDelay: `${i * 140}ms` }}>
              <Wash color={n.color} className={s.numWash} />
              <p className={s.numValue}>
                <CountUp to={n.to} />
                <small>{n.unit}</small>
              </p>
              <p className={s.numLabel}>{n.label}</p>
            </Paint>
          ))}
        </div>
        <p className={s.small}>※数字はデモ用の例示です</p>
      </section>

      {/* ものがたり */}
      <section className={s.section}>
        <Title en="Stories" color="var(--rose)">ある日の、ものがたり</Title>
        <div className={s.storyFeature}>
          <PaintedImg
            src="/images/nursing-real/scene-rehab.svg"
            alt="理学療法士とご利用者がリハビリをしている様子（イメージ・架空の人物）"
            seed={21}
            className={s.storyImg}
            tint="var(--sage)"
          />
          <Reveal variant="right" className={s.storyText}>
            <p className={s.storyDate}>12月のある火曜日</p>
            <h3>「もう一度、畑に出たいんよ」</h3>
            <p>
              退院したばかりのSさん（80代・架空）の目標は、春に玉ねぎを植えること。理学療法士と一緒に、玄関の段差から練習を始めました。三か月後、Sさんは自分の足で畑の土を踏みました。
            </p>
            <Link href="/hp/nursing/h/stories/" className={s.linkHand}>ほかのものがたりを読む →</Link>
          </Reveal>
        </div>
      </section>

      {/* スタッフ：テープで貼った写真がホバーでめくれる */}
      <section className={`${s.section} ${s.tinted}`}>
        <Title en="Our team" color="var(--ochre)">伺うのは、こんな人たち</Title>
        <div className={s.polaroids}>
          {team.map((t, i) => (
            <Reveal key={t.name} variant="zoom" delay={i * 140}>
              <figure className={s.polaroid} style={{ ["--r" as string]: `${[-3, 2, -1.5][i]}deg` }}>
                <span className={s.tape} aria-hidden="true" />
                <span className={s.polaroidImg}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.src} alt={`${t.role} ${t.name}の写真（イメージ・架空の人物）`} loading="lazy" />
                </span>
                <figcaption>
                  <b>{t.role} {t.name}</b>
                  <span>{t.note}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <div className={s.voiceRow}>
          {voices.map((v, i) => (
            <Reveal key={v.name} delay={i * 120} className={s.voice}>
              <p>「{v.text}」</p>
              <span>{v.name}（{v.years}）</span>
            </Reveal>
          ))}
        </div>
        <p className={s.center}><Link href="/hp/nursing/h/about/" className={s.btnGhost}>わたしたちについて</Link></p>
      </section>

      {/* ご利用の流れ：筆の線でつながる */}
      <section className={s.section} id="flow">
        <Title en="How to start" color="var(--peach)">ご利用の流れ</Title>
        <Paint className={s.flowWrap}>
          <svg className={s.flowLine} viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true" style={{ filter: "url(#hRough)" }}>
            <path d="M20 30 C 160 6, 280 54, 420 30 S 700 8, 820 32 S 960 40, 990 28" pathLength={1} />
          </svg>
          <ol className={s.flow}>
          {flow.map((f, i) => (
            <li key={f.step} style={{ ["--d" as string]: `${400 + i * 350}ms` }}>
              <span className={s.flowDot} style={{ background: ["#f2b896", "#a9c4a3", "#e7a3a6", "#e9c06e"][i] }}>{i + 1}</span>
              <p className={s.flowStep}>{f.step}</p>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
          </ol>
        </Paint>
      </section>

      {/* お知らせ */}
      <section className={`${s.section} ${s.narrow}`} id="news">
        <Title en="News" color="var(--sage)">お知らせ</Title>
        <div className={s.news}>
          {news.map((n, i) => (
            <Reveal key={n.title} delay={i * 100}>
              <p className={s.newsItem}>
                <time>{n.date}</time>
                <span className={s.newsLabel}>{n.label}</span>
                <span>{n.title}</span>
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <Contact />
    </>
  );
}
