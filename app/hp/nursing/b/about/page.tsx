import type { Metadata } from "next";
import Link from "next/link";
import u from "../sub.module.css";
import DummyPhoto from "../../_shared/DummyPhoto";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import { day, news, station } from "../../_shared/data";

export const metadata: Metadata = { title: "ステーション | B案 Bento Cool" };

// 数字はすべてデモ用の例示
const stats = [
  { to: 12, unit: "人", label: "看護師・リハビリ職" },
  { to: 24, unit: "h", label: "電話がつながる" },
  { to: 480, unit: "件", label: "ひと月の訪問" },
  { to: 10, unit: "年目", label: "地域で訪問を続けて" },
];

export default function DesignBAbout() {
  return (
    <>
      <section className={u.pageBento}>
        <div className={`${u.tile} ${u.pMain}`}>
          <p className={u.crumb}><Link href="/hp/nursing/b/">トップ</Link> / ステーション</p>
          <span className={u.badge}>About</span>
          <svg className={u.spark} viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3v34M3 20h34M8 8l24 24M32 8 8 32" /></svg>
          <span className={u.cube} aria-hidden="true" />
          <h1>
            まちの中の、
            <br />
            <span className={u.grad}>小さな看護チーム。</span>
          </h1>
          <p>朝のミーティングで利用者さんのことを共有してから、電動自転車や車でそれぞれのおうちへ。チームで、ひとりの暮らしを支えています。</p>
        </div>
        <DummyPhoto label="朝のミーティング" tone="mono" cool className={`${u.tile} ${u.pPhoto}`} />
        <div className={`${u.tile} ${u.pS1}`}>
          <span className={u.big}><CountUp to={365} duration={1600} /><small>日</small></span>
          <p>緊急時の電話相談と訪問に対応</p>
          <span className={u.ring} aria-hidden="true" />
        </div>
        <Link href="#access" className={`${u.tile} ${u.pS2}`}>
          <span className={u.big}>↓</span>
          <p>アクセス・地図を見る</p>
        </Link>
      </section>

      <section className={u.section}>
        <Reveal variant="up"><h2 className={u.h2}>数字で見るルミナ</h2></Reveal>
        <div className={u.stats}>
          {stats.map((st, i) => (
            <Reveal key={st.label} variant="zoom" delay={i * 110}>
              <div className={`${u.stat} ${u.lift}`}>
                <b><CountUp to={st.to} duration={1400 + i * 200} /><small>{st.unit}</small></b>
                <span>{st.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <p className={u.note}>※ 数字はデモ用の例示です</p>
      </section>

      <section className={u.section}>
        <Reveal variant="up"><h2 className={u.h2}>ステーションの1日</h2></Reveal>
        <Reveal variant="up" delay={100}><p className={u.sub}>記録は訪問先で済ませるので、夕方にはみんなで情報共有して帰ります。</p></Reveal>
        <ol className={u.day}>
          {day.map((d, i) => (
            <li key={d.time}>
              <Reveal variant="zoom" delay={(i % 3) * 110}>
                <div className={`${u.card} ${u.lift}`}>
                  <span className={u.time}>{d.time}</span>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section id="access" className={u.section}>
        <Reveal variant="up"><h2 className={u.h2}>概要・アクセス</h2></Reveal>
        <div className={u.info}>
          <Reveal variant="left">
            <div className={`${u.card} ${u.lift}`}>
              <dl className={u.dl}>
                <div><dt>名称</dt><dd>{station.name}</dd></div>
                <div><dt>所在地</dt><dd>{station.address}</dd></div>
                <div><dt>電話</dt><dd>{station.tel}</dd></div>
                <div><dt>営業時間</dt><dd>{station.hours}</dd></div>
                <div><dt>エリア</dt><dd>{station.area}</dd></div>
                <div><dt>アクセス</dt><dd>デモ駅 東口から徒歩5分（架空）</dd></div>
              </dl>
            </div>
          </Reveal>
          <Reveal variant="right" delay={120}>
            <div className={`${u.mapTile} ${u.lift}`} role="img" aria-label="ステーション周辺の地図（イメージ）">
              <span className={u.mapDots} />
              <span className={`${u.mapRoad} ${u.mapRoad1}`} />
              <span className={`${u.mapRoad} ${u.mapRoad2}`} />
              <span className={`${u.mapRoad} ${u.mapRoad3}`} />
              <span className={u.mapStationTag}>デモ駅</span>
              <span className={u.mapPin}><i /><b>Lumina</b></span>
            </div>
          </Reveal>
        </div>
        <p className={u.note}>※ 地図はイメージです。実在の場所ではありません</p>
      </section>

      <section className={u.section}>
        <Reveal variant="up"><h2 className={u.h2}>お知らせ</h2></Reveal>
        <ul className={u.news}>
          {news.map((n, i) => (
            <li key={n.title}>
              <Reveal variant="left" delay={i * 100}>
                <div className={u.newsRow}>
                  <time>{n.date}</time>
                  <span className={u.newsLabel}>{n.label}</span>
                  <span>{n.title}</span>
                  <span className={u.newsArrow}>→</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className={u.section}>
        <div className={u.cta}>
          <Reveal variant="zoom">
            <div className={u.ctaMain}>
              <span className={u.ctaBlob} aria-hidden="true" />
              <h2>見学・ご相談、<br />いつでもどうぞ。</h2>
              <a href={`tel:${station.tel}`} className={u.tel}>{station.tel}</a>
              <p>{station.hours}</p>
            </div>
          </Reveal>
          <div className={u.ctaSide}>
            <Reveal variant="left" delay={120}>
              <Link href="/hp/nursing/b/staff/" className={`${u.ctaLink} ${u.lift}`}>スタッフ紹介<span>↗</span></Link>
            </Reveal>
            <Reveal variant="left" delay={220}>
              <Link href="/hp/nursing/recruit/" className={`${u.ctaLink} ${u.ctaLinkDark} ${u.lift}`}>採用情報<span>↗</span></Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
