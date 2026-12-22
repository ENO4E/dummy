import type { Metadata } from "next";
import Link from "next/link";
import s from "../a.module.css";
import u from "../sub.module.css";
import DummyPhoto from "../../_shared/DummyPhoto";
import Reveal from "../../../_shared/Reveal";
import { Rule, VerticalTitle, slow } from "../parts";
import { news, station, voices } from "../../_shared/data";

export const metadata: Metadata = { title: "ステーション案内 | A案 Editorial" };

// 事業所の概要（人数・年はデモ用の例示）
const outline = [
  ["名称", station.name],
  ["所在地", station.address],
  ["電話", station.tel],
  ["営業時間", station.hours],
  ["訪問エリア", station.area],
  ["職員", "看護師 8名・理学療法士 3名・作業療法士 1名・事務 1名"],
  ["開設", "2016年4月"],
];

const history = [
  { year: "2016", text: "看護師3名で、デモ町の小さな一室から開設。" },
  { year: "2018", text: "理学療法士・作業療法士が加わり、訪問リハビリを始める。" },
  { year: "2020", text: "24時間の電話相談と緊急時の訪問体制を整える。" },
  { year: "2023", text: "小児・精神科の訪問看護を始め、デモ市の全域へ訪問エリアを広げる。" },
  { year: "2026", text: "現在のデモビル2階へ移転。地域の介護者向け勉強会を毎月開催。" },
];

const tones = ["peach", "sand", "apricot"] as const;

export default function DesignAAbout() {
  return (
    <>
      <section className={u.pageHero}>
        <VerticalTitle lines={["まちの片隅に、", "看護の灯りを。"]} className={u.pageTitle} />
        <div className={u.pageArt}>
          <Reveal variant="clip" delay={200} style={{ transitionDuration: "1.8s" }}>
            <DummyPhoto label="朝のミーティング" tone="mono" className={u.pagePhoto} />
          </Reveal>
          <span className={u.frameLine} aria-hidden="true" />
        </div>
        <Reveal variant="fade" delay={900} style={slow} className={u.pageSide}>
          <p className={u.crumb}><Link href="/hp/nursing/a/">トップ</Link>　/　ステーション案内</p>
          <p className={u.kicker}>About the Station</p>
          <p className={u.lead}>
            タックスは、看護師とリハビリ職が集まる小さなステーションです。朝のミーティングで利用者さんのことを話し合ってから、それぞれのお宅へ出発します。
          </p>
        </Reveal>
      </section>

      <section className={u.section}>
        <Rule />
        <p className={s.num} style={{ marginTop: 40 }}>01 — Message</p>
        <div className={u.message}>
          <Reveal variant="clip" style={{ transitionDuration: "1.6s" }}>
            <DummyPhoto label="笑顔のスタッフ" tone="sand" className={u.messagePhoto} />
          </Reveal>
          <Reveal variant="fade" delay={400} style={{ transitionDuration: "2s" }}>
            <blockquote>「家に帰りたい」を、<br />あきらめない地域に。</blockquote>
            <p className={u.messageBody}>
              病院から家に帰るとき、ご本人もご家族も、たくさんの不安を抱えています。私たちは、その不安をひとつずつ一緒にほどいていく存在でありたいと考えています。
            </p>
            <p className={u.messageBody}>
              看護は、処置の上手さだけでは成り立ちません。その方が大切にしてきた習慣や、家族との時間、窓から見える景色。そうしたものを守ることも、私たちの仕事です。
            </p>
            <p className={u.sign}>管理者・看護師　Dさん（架空の人物です）</p>
          </Reveal>
        </div>
      </section>

      <section className={u.section}>
        <Rule />
        <p className={s.num} style={{ marginTop: 40 }}>02 — Outline</p>
        <Reveal variant="fade" style={slow}>
          <h2 className={s.h2}>事業所の概要</h2>
        </Reveal>
        <dl className={u.outline}>
          {outline.map(([k, v], i) => (
            <Reveal key={k} variant="fade" delay={i * 100} style={slow}>
              <div className={u.outlineRow}><dt>{k}</dt><dd>{v}</dd></div>
            </Reveal>
          ))}
        </dl>
        <p className={u.note}>※ 人数・年はデモ用の例示です。</p>
      </section>

      <section className={u.section}>
        <Rule />
        <p className={s.num} style={{ marginTop: 40 }}>03 — History</p>
        <Reveal variant="fade" style={slow}>
          <h2 className={s.h2}>歩み</h2>
        </Reveal>
        <ol className={u.history}>
          {history.map((h, i) => (
            <li key={h.year}>
              <Reveal variant="fade" delay={i * 140} style={slow}>
                <div className={u.historyRow}><b>{h.year}</b><p>{h.text}</p></div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className={u.section}>
        <Rule />
        <p className={s.num} style={{ marginTop: 40 }}>04 — Staff</p>
        <Reveal variant="fade" style={slow}>
          <h2 className={s.h2}>ここで働く人たち</h2>
        </Reveal>
        <div className={u.staff}>
          {voices.map((v, i) => (
            <Reveal key={v.name} variant="up" delay={i * 220} style={slow}>
              <figure className={u.staffCard}>
                <DummyPhoto label={`${v.name}の写真`} tone={tones[i]} className={u.staffPhoto} />
                <figcaption>
                  <strong>{v.name}</strong>
                  <small>{v.years}</small>
                  <p>{v.text}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="access" className={u.section}>
        <Rule />
        <p className={s.num} style={{ marginTop: 40 }}>05 — Access</p>
        <Reveal variant="fade" style={slow}>
          <h2 className={s.h2}>ステーションの場所</h2>
        </Reveal>
        <div className={u.access}>
          <Reveal variant="clip" style={{ transitionDuration: "1.8s" }}>
            <svg className={u.map} viewBox="0 0 600 380" role="img" aria-label="ステーション周辺の地図（イメージ）">
              <path className={u.mapRiver} d="M-20 300 C 120 260 220 340 360 300 S 560 250 640 280" />
              <path className={u.mapRoad} d="M0 120 H600 M0 220 H600 M140 0 V380 M430 0 V380" />
              <rect className={u.mapStation} x="96" y="98" width="88" height="44" />
              <text className={u.mapLabelLight} x="112" y="125">デモ駅</text>
              <path className={u.mapRoute} d="M184 120 H300 V220 H430" />
              <circle className={u.mapPulse} cx="430" cy="220" r="14" />
              <circle className={u.mapPin} cx="430" cy="220" r="8" />
              <text className={u.mapLabel} x="448" y="208">タックス</text>
              <text className={u.mapLabel} x="24" y="345">デモ川</text>
            </svg>
          </Reveal>
          <Reveal variant="fade" delay={300} style={slow}>
            <dl className={u.dl}>
              <div><dt>所在地</dt><dd>{station.address}</dd></div>
              <div><dt>電車</dt><dd>デモ駅 東口から徒歩5分（架空）</dd></div>
              <div><dt>お車</dt><dd>建物の裏に来客用の駐車場が1台分あります（架空）</dd></div>
              <div><dt>電話</dt><dd>{station.tel}</dd></div>
            </dl>
            <p className={u.note}>※ 地図はイメージです。実在の場所ではありません。</p>
          </Reveal>
        </div>
      </section>

      <section className={`${u.section} ${u.sectionLast}`}>
        <Rule />
        <p className={s.num} style={{ marginTop: 40 }}>06 — News</p>
        <Reveal variant="fade" style={slow}>
          <h2 className={s.h2}>お知らせ</h2>
        </Reveal>
        <ul className={u.news}>
          {news.map((n, i) => (
            <li key={n.title}>
              <Reveal variant="fade" delay={i * 140} style={slow}>
                <div className={u.newsRow}>
                  <time>{n.date}</time>
                  <span className={u.newsLabel}>{n.label}</span>
                  <span>{n.title}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className={u.cta}>
        <Reveal variant="fade" style={slow}>
          <p className={u.kicker}>Recruit</p>
          <h2 className={u.ctaTitle}>このチームで、<br />一緒に働きませんか。</h2>
          <p className={u.ctaHours}>見学・カジュアル面談だけでも歓迎しています。</p>
          <div className={u.ctaLinks}>
            <Link href="/hp/nursing/recruit/" className={u.ghost}>採用情報を見る</Link>
            <Link href="/hp/nursing/a/services/" className={u.ghost}>できること</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
