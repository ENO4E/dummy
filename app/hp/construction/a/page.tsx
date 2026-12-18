import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import s from "./a.module.css";
import DemoBar from "../../_shared/DemoBar";
import Illust from "../../_shared/Illust";
import { company, news, services } from "../_shared/data";

export const metadata: Metadata = { title: "A案 Steel Industrial | 株式会社テラス建設（デモ）" };

const noto = Noto_Sans_JP({ weight: ["400", "700"], subsets: ["latin"], preload: false, display: "swap" });

// エコノミー：テンプレート型の定型的なコーポレートサイト（動きはホバーの色変化のみ）
export default function ConstructionA() {
  return (
    <div className={`${s.site} ${noto.className}`}>
      <DemoBar industry="construction" current="a" />
      <header className={s.header}>
        <div className={s.headInner}>
          <a href="#top" className={s.logo}>
            <span className={s.logoMark}>T</span>
            {company.name}
          </a>
          <nav className={s.nav}>
            <a href="#services">事業内容</a>
            <a href="#company">会社概要</a>
            <a href="#news">お知らせ</a>
            <a href="#contact" className={s.headBtn}>お問い合わせ</a>
          </nav>
        </div>
      </header>

      <section id="top" className={s.hero}>
        <div className={s.heroInner}>
          <div className={s.heroText}>
            <p className={s.heroSub}>総合建設業　{company.nameEn}</p>
            <h1 className={s.heroTitle}>{company.catch}</h1>
            <p className={s.heroLead}>
              建築・土木・住宅・リフォームまで、地域の工事を一貫してお引き受けする総合建設会社です。
            </p>
            <a href="#contact" className={s.btn}>お問い合わせ</a>
          </div>
          <Illust src="construction/site" alt="建設中のビルの現場" className={s.heroPhoto} />
        </div>
      </section>

      <section id="services" className={s.section}>
        <h2 className={s.h2}>事業内容</h2>
        <div className={s.svc}>
          {services.map((v) => (
            <article key={v.no} className={s.svcCard}>
              <Illust src={`construction/${v.img}`} alt={v.title} className={s.svcPhoto} />
              <div className={s.svcBody}>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="company" className={`${s.section} ${s.gray}`}>
        <h2 className={s.h2}>会社概要</h2>
        <table className={s.table}>
          <tbody>
            <tr><th>会社名</th><td>{company.name}</td></tr>
            <tr><th>所在地</th><td>{company.address}</td></tr>
            <tr><th>電話番号</th><td>{company.tel}</td></tr>
            <tr><th>営業時間</th><td>{company.hours}</td></tr>
            <tr><th>創業</th><td>{company.founded}</td></tr>
            <tr><th>社員数</th><td>{company.staff}</td></tr>
            <tr><th>建設業許可</th><td>{company.license}</td></tr>
          </tbody>
        </table>
      </section>

      <section id="news" className={s.section}>
        <h2 className={s.h2}>お知らせ</h2>
        <ul className={s.news}>
          {news.map((n) => (
            <li key={n.title}>
              <time>{n.date}</time>
              <span className={s.newsLabel}>{n.label}</span>
              <p>{n.title}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className={s.contact}>
        <h2 className={s.contactTitle}>お問い合わせ</h2>
        <p>工事のご相談・お見積りは無料です。お気軽にお電話ください。</p>
        <p className={s.tel}>TEL {company.tel}</p>
        <p className={s.hours}>{company.hours}</p>
        <a href={`tel:${company.tel}`} className={s.btn}>電話で相談する</a>
      </section>

      <footer className={s.footer}>
        <p className={s.footLogo}>{company.name}</p>
        <p>{company.address}　TEL {company.tel}</p>
        <p className={s.copy}>© {company.nameEn}</p>
        <p className={s.demo}>※デモ用の架空の会社です。掲載の会社名・住所・電話番号・実績はすべて架空のものです。</p>
      </footer>
    </div>
  );
}
