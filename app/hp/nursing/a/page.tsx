import type { Metadata } from "next";
import Link from "next/link";
import { Shippori_Mincho } from "next/font/google";
import s from "./a.module.css";
import DemoBar from "../_shared/DemoBar";
import DummyPhoto from "../_shared/DummyPhoto";
import { news, services, station } from "../_shared/data";

export const metadata: Metadata = { title: "A案 Editorial" };

const mincho = Shippori_Mincho({ weight: ["500", "700"], subsets: ["latin"], preload: false, display: "swap" });

// エコノミー：定型的な1ページ。動きはホバーで色が変わる程度
export default function DesignA() {
  return (
    <div className={`${s.site} ${mincho.className}`}>
      <DemoBar current="a" />
      <header className={s.header}>
        <Link href="/hp/nursing/a/" className={s.logo}>
          ルミナ<small>訪問看護ステーション</small>
        </Link>
        <nav className={s.nav}>
          <a href="#services">サービス</a>
          <a href="#about">事業所概要</a>
          <a href="#news">お知らせ</a>
          <a href="#contact" className={s.navContact}>お問い合わせ</a>
        </nav>
      </header>

      <section className={s.hero}>
        <div className={s.heroText}>
          <p className={s.kicker}>Home Nursing Station</p>
          <h1 className={s.heroTitle}>
            住み慣れた家で、
            <br />
            その人らしく。
          </h1>
          <p className={s.heroLead}>
            ルミナは、看護師とリハビリ職がご自宅に伺う訪問看護ステーションです。医療的ケアから看取りまで、暮らしの場で支えます。
          </p>
          <a href="#contact" className={s.btn}>お問い合わせ</a>
        </div>
        <DummyPhoto label="窓辺で利用者さんと話す看護師" tone="sand" className={s.heroPhoto} />
      </section>

      <section id="services" className={s.section}>
        <h2 className={s.h2}>サービス内容</h2>
        <ul className={s.cards}>
          {services.map((v) => (
            <li key={v.no} className={s.card}>
              <span className={s.cardNo}>{v.no}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className={`${s.section} ${s.alt}`}>
        <h2 className={s.h2}>事業所概要</h2>
        <dl className={s.table}>
          <div><dt>事業所名</dt><dd>{station.name}</dd></div>
          <div><dt>所在地</dt><dd>{station.address}</dd></div>
          <div><dt>電話番号</dt><dd>{station.tel}</dd></div>
          <div><dt>営業時間</dt><dd>{station.hours}</dd></div>
          <div><dt>訪問エリア</dt><dd>{station.area}</dd></div>
          <div><dt>職種</dt><dd>看護師・理学療法士・作業療法士</dd></div>
          <div><dt>採用情報</dt><dd>看護師・理学療法士・作業療法士を募集しています。詳しくはお電話でお問い合わせください。</dd></div>
        </dl>
      </section>

      <section id="news" className={s.section}>
        <h2 className={s.h2}>お知らせ</h2>
        <ul className={s.news}>
          {news.map((n) => (
            <li key={n.title}>
              <time>{n.date}</time>
              <span className={s.label}>{n.label}</span>
              <span>{n.title}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className={s.contact}>
        <h2 className={s.h2}>お問い合わせ</h2>
        <p>ご利用のご相談は、お電話で承ります。ケアマネジャーの方からのご相談も受け付けています。</p>
        <p className={s.tel}>TEL {station.tel}</p>
        <p className={s.small}>{station.hours}</p>
      </section>

      <footer className={s.footer}>
        <p className={s.footerLogo}>{station.name}</p>
        <p>{station.address}　TEL {station.tel}</p>
        <p className={s.small}>※デモ用の架空の事業所です</p>
      </footer>
    </div>
  );
}
