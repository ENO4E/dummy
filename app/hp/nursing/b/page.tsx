import type { Metadata } from "next";
import Link from "next/link";
import s from "./b.module.css";
import DemoBar from "../_shared/DemoBar";
import DummyPhoto from "../_shared/DummyPhoto";
import Reveal from "../../_shared/Reveal";
import { flow, news, services, station, voices } from "../_shared/data";

export const metadata: Metadata = { title: "B案 Bento Cool" };

const icons = ["✚", "↻", "☾", "☺"];

// ライト：1ページ。動きは Reveal の控えめなフェードとホバーのみ
export default function DesignB() {
  return (
    <div className={s.site}>
      <DemoBar current="b" />
      <header className={s.header}>
        <Link href="/hp/nursing/b/" className={s.logo}>
          <span className={s.logoDot} />
          Lumina<span className={s.logoJp}>訪問看護ステーション</span>
        </Link>
        <nav className={s.nav}>
          <a href="#services">サービス</a>
          <a href="#flow">ご利用の流れ</a>
          <a href="#news">お知らせ</a>
          <a href="#contact" className={s.navContact}>お問い合わせ</a>
        </nav>
      </header>

      <section className={s.bento}>
        <div className={`${s.tile} ${s.tMain}`}>
          <span className={s.badge}>訪問看護ステーション</span>
          <h1>
            看護を、
            <br />
            <span className={s.grad}>家まで届ける。</span>
          </h1>
          <p>看護師とリハビリ職がご自宅を訪問し、医療的ケア・リハビリ・看取りまで、住み慣れた家での暮らしを支えます。</p>
        </div>
        <DummyPhoto label="ご自宅で利用者さんの手を取る看護師" tone="mono" cool className={`${s.tile} ${s.tPhoto}`} />
        <div className={`${s.tile} ${s.t24}`}>
          <span className={s.big}>24<small>h</small></span>
          <p>365日、緊急時の電話相談と訪問に対応</p>
        </div>
        <div className={`${s.tile} ${s.tTeam}`}>
          <div className={s.avatars}>
            {["看", "看", "PT", "OT", "+11"].map((a, i) => (
              <span key={i}>{a}</span>
            ))}
          </div>
          <p>看護師・理学療法士・作業療法士のチーム</p>
        </div>
        <div className={`${s.tile} ${s.tArea}`}>
          <p className={s.label}>訪問エリア</p>
          <p className={s.area}>{station.area}</p>
          <div className={s.map} aria-hidden="true" />
        </div>
        <div className={`${s.tile} ${s.tRecruit}`}>
          <span className={s.live}><i className={s.liveDot} />スタッフ募集中</span>
          <p>看護師・PT・OT<br />一緒に働きませんか</p>
          <small>採用のご相談は {station.tel} まで</small>
        </div>
      </section>

      <section id="services" className={s.section}>
        <Reveal variant="up"><h2 className={s.h2}>ご自宅でできること</h2></Reveal>
        <div className={s.grid4}>
          {services.map((v, i) => (
            <Reveal key={v.no} variant="fade" delay={i * 80}>
              <article className={`${s.card} ${s.lift}`}>
                <span className={s.icon}>{icons[i]}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="flow" className={s.section}>
        <Reveal variant="up"><h2 className={s.h2}>ご利用の流れ</h2></Reveal>
        <ol className={s.flow}>
          {flow.map((f, i) => (
            <li key={f.step}>
              <Reveal variant="fade" delay={i * 80} className={s.flowCard}>
                <div className={`${s.card} ${s.lift}`}>
                  <span className={s.step}>{i + 1}</span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section id="news" className={s.section}>
        <Reveal variant="up"><h2 className={s.h2}>お知らせ・スタッフの声</h2></Reveal>
        <div className={s.newsGrid}>
          <Reveal variant="fade">
            <ul className={`${s.card} ${s.news}`}>
              {news.map((n) => (
                <li key={n.title}>
                  <time>{n.date}</time>
                  <span className={s.newsLabel}>{n.label}</span>
                  <span>{n.title}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal variant="fade" delay={100}>
            <div className={`${s.card} ${s.tgQuote}`}>
              <p className={s.quote}>「{voices[1].text}」</p>
              <p className={s.who}>{voices[1].name}・{voices[1].years}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contact" className={s.section}>
        <Reveal variant="up">
          <div className={s.contact}>
            <h2>ご相談はお気軽に</h2>
            <p>ご本人・ご家族、ケアマネジャーの方からのご相談を受け付けています。</p>
            <p className={s.tel}>TEL {station.tel}</p>
            <p className={s.hours}>{station.hours}</p>
          </div>
        </Reveal>
      </section>

      <footer className={s.footer}>
        <p><strong>{station.name}</strong></p>
        <p>{station.address}</p>
        <p>TEL {station.tel}・{station.hours}</p>
        <p>※デモ用の架空の事業所です</p>
      </footer>
    </div>
  );
}
