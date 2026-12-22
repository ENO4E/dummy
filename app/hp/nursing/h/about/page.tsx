import type { Metadata } from "next";
import Link from "next/link";
import s from "../h.module.css";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import Paint from "../Paint";
import { Brush, Contact, PageHero, PaintedImg, Title, Wash } from "../parts";
import { news, station } from "../../_shared/data";

export const metadata: Metadata = { title: "わたしたち | H案 Watercolor" };

const values = [
  { word: "ゆっくり", color: "var(--peach)", text: "急がせない。その方の言葉が出てくるまで待ちます。" },
  { word: "ていねいに", color: "var(--sage)", text: "小さな変化も見のがさず、記録して、チームで分かち合います。" },
  { word: "いっしょに", color: "var(--rose)", text: "ご本人・ご家族・主治医・ケアマネジャーと、同じ方向を向いて。" },
];

const members = [
  { src: "/images/nursing-real/staff-manager.svg", role: "管理者・看護師", name: "Mさん", note: "訪問看護歴20年" },
  { src: "/images/nursing-real/staff-nurse1.svg", role: "看護師", name: "Aさん", note: "緩和ケアの研修修了" },
  { src: "/images/nursing-real/staff-nurse2.svg", role: "看護師", name: "Dさん", note: "小児の在宅ケア担当" },
  { src: "/images/nursing-real/staff-pt.svg", role: "理学療法士", name: "Bさん", note: "住まいの改修の相談も" },
];

const info = [
  ["事業所名", station.name],
  ["所在地", station.address],
  ["電話", `${station.tel}（デモ用の架空の番号）`],
  ["受付時間", station.hours],
  ["訪問エリア", station.area],
  ["職員", "看護師12名・理学療法士4名・作業療法士2名（例）"],
  ["開設", "2018年4月（架空）"],
];

export default function DesignHAbout() {
  return (
    <>
      <PageHero
        crumb="わたしたち"
        en="About us"
        title={["この町の、", "訪問看護師です。"]}
        lead="タックス訪問看護ステーションは、看護師とリハビリ職あわせて18名のステーションです。地域のかかりつけ医やケアマネジャーと手を取り合い、在宅での療養を支えています。"
        img="/images/nursing-real/scene-team.svg"
        alt="ステーションのスタッフ3人（イメージ・架空の人物）"
        color="var(--ochre)"
        seed={12}
      />

      {/* 管理者のあいさつ */}
      <section className={s.section}>
        <div className={s.message}>
          <PaintedImg
            src="/images/nursing-real/staff-manager.svg"
            alt="管理者の看護師（イメージ・架空の人物）"
            seed={51}
            className={s.messageImg}
            tint="var(--peach)"
            pos="50% 30%"
          />
          <div className={s.messageText}>
            <Title en="Message">管理者より</Title>
            <Reveal>
              <p>
                病院で働いていたころ、退院していく方の背中を見送りながら「この方は、家でどんなふうに暮らすのだろう」とよく考えていました。
              </p>
            </Reveal>
            <Reveal delay={120}>
              <p>
                訪問看護をはじめて、その答えを毎日教えてもらっています。台所の匂い、壁のカレンダー、窓から見える庭。そのすべてが、その方の「らしさ」です。私たちは、その色を消さないように、そっと看護を重ねていきたいと思っています。
              </p>
            </Reveal>
            <Reveal delay={240}>
              <p className={s.sign}>管理者　M（架空の人物）</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 大切にしていること：3つの言葉がにじむ */}
      <section className={`${s.section} ${s.tinted}`}>
        <Title en="Our values" color="var(--sage)" center>大切にしている、3つのこと</Title>
        <div className={s.values}>
          {values.map((v, i) => (
            <Paint key={v.word} className={s.value} style={{ ["--d" as string]: `${i * 220}ms` }}>
              <Wash color={v.color} className={s.valueWash} />
              <p className={s.valueWord}>{v.word}</p>
              <p>{v.text}</p>
            </Paint>
          ))}
        </div>
      </section>

      {/* スタッフ */}
      <section className={s.section}>
        <Title en="Members" color="var(--ochre)">スタッフ紹介</Title>
        <div className={`${s.polaroids} ${s.polaroids4}`}>
          {members.map((t, i) => (
            <Reveal key={t.name} variant="zoom" delay={i * 120}>
              <figure className={s.polaroid} style={{ ["--r" as string]: `${[-2.5, 1.5, -1, 2.5][i]}deg` }}>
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
        <div className={s.numGrid}>
          {[
            { to: 12, unit: "名", label: "看護師", color: "var(--peach)" },
            { to: 6, unit: "名", label: "リハビリ職", color: "var(--sage)" },
            { to: 85, unit: "%", label: "訪問看護5年以上", color: "var(--rose)" },
          ].map((n) => (
            <Paint key={n.label} className={s.num}>
              <Wash color={n.color} className={s.numWash} />
              <p className={s.numValue}><CountUp to={n.to} /><small>{n.unit}</small></p>
              <p className={s.numLabel}>{n.label}</p>
            </Paint>
          ))}
        </div>
        <p className={s.small}>※人数・割合はデモ用の例示です</p>
      </section>

      {/* 事業所の案内とアクセス */}
      <section className={`${s.section} ${s.tinted}`} id="access">
        <Title en="Station" color="var(--peach)">事業所のご案内</Title>
        <div className={s.infoWrap}>
          <Reveal variant="left">
            <dl className={s.info}>
              {info.map(([k, v]) => (
                <div key={k} className={s.infoRow}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Paint className={s.map}>
            <svg viewBox="0 0 400 300" aria-label="事業所までの手描きの地図（架空）" role="img">
              <path className={s.mapRoad} d="M0 150 C 120 140, 260 170, 400 150 M210 0 C 200 100, 220 200, 205 300" pathLength={1} />
              <path className={s.mapRiver} d="M0 250 C 100 230, 180 280, 260 250 S 360 230, 400 240" pathLength={1} />
              <g className={s.mapPin}>
                <path d="M270 80 c -14 0 -22 10 -22 22 c 0 16 22 34 22 34 s 22 -18 22 -34 c 0 -12 -8 -22 -22 -22 Z" />
                <circle cx="270" cy="102" r="7" fill="#fffaf2" />
              </g>
              <text x="296" y="96">タックス</text>
              <text x="40" y="130">デモ駅</text>
              <rect x="40" y="138" width="60" height="16" rx="4" className={s.mapStation} />
              <text x="60" y="200">徒歩8分</text>
            </svg>
          </Paint>
        </div>
      </section>

      {/* お知らせ */}
      <section className={`${s.section} ${s.narrow}`}>
        <Title en="News" color="var(--rose)">お知らせ</Title>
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
        <Paint className={s.introBrush}><Brush color="var(--ochre)" /></Paint>
        <p className={s.center}><Link href="/hp/nursing/recruit/" className={s.btn}>採用情報を見る</Link></p>
      </section>

      <Contact />
    </>
  );
}
