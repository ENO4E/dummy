import type { Metadata } from "next";
import Link from "next/link";
import { Inter } from "next/font/google";
import s from "./e.module.css";
import DemoBar from "../../_nursing-shared/DemoBar";
import DummyPhoto from "../../_nursing-shared/DummyPhoto";
import { flow, jobs, services, station, voices } from "../../nursing/data";

export const metadata: Metadata = { title: "E案 Swiss" };

const inter = Inter({ subsets: ["latin"], weight: ["400", "700", "900"], display: "swap" });

export default function DesignE() {
  return (
    <div className={`${s.site} ${inter.className}`}>
      <DemoBar current="e" />
      <header className={s.header}>
        <Link href="/nursing-designs/e/" className={s.logo}>LUMINA®</Link>
        <span className={s.meta}>訪問看護ステーション</span>
        <nav className={s.nav}>
          <a href="#services">01 できること</a>
          <a href="#voice">02 スタッフ</a>
          <a href="#flow">03 ご利用の流れ</a>
          <a href="#recruit" className={s.navRecruit}>04 採用情報 ↘</a>
        </nav>
      </header>

      <section className={s.hero}>
        <div className={s.heroMeta}>
          <span>[訪問看護ステーション]</span>
          <span>{station.area}</span>
          <span>24h / 365d</span>
        </div>
        <h1 className={s.heroTitle}>
          <span className={s.en}>HOME</span>
          <span className={s.en}>NURSING<span className={s.dot}>.</span></span>
        </h1>
        <div className={s.heroBottom}>
          <p className={s.heroJp}>看護師が、<br />家に来る。</p>
          <p className={s.heroLead}>
            ルミナは、看護師・理学療法士・作業療法士がご自宅を訪問し、医療的ケア・リハビリ・看取りまでを行う訪問看護ステーションです。
          </p>
          <DummyPhoto label="玄関先で靴を揃える看護師" tone="mono" className={s.heroPhoto} />
        </div>
      </section>

      <section id="services" className={s.section}>
        <div className={s.secHead}>
          <span className={s.secNo}>01</span>
          <h2>できること<small>Services</small></h2>
        </div>
        <ul className={s.rows}>
          {services.map((v) => (
            <li key={v.no}>
              <span className={s.rowNo}>{v.no}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
              <span className={s.rowArrow}>→</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="voice" className={s.section}>
        <div className={s.secHead}>
          <span className={s.secNo}>02</span>
          <h2>スタッフ<small>People</small></h2>
        </div>
        <div className={s.people}>
          {voices.map((v, i) => (
            <figure key={v.name}>
              <DummyPhoto label={v.name} tone="mono" className={s.personPhoto} />
              <figcaption>
                <span className={s.mono}>{String(i + 1).padStart(2, "0")} — {v.years}</span>
                <strong>{v.name}</strong>
                <p>{v.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="flow" className={s.section}>
        <div className={s.secHead}>
          <span className={s.secNo}>03</span>
          <h2>ご利用の流れ<small>Flow</small></h2>
        </div>
        <ol className={s.flow}>
          {flow.map((f, i) => (
            <li key={f.step}>
              <span className={s.flowBig}>{i + 1}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="recruit" className={s.recruit}>
        <p className={s.mono}>04 — Recruit</p>
        <h2 className={s.recruitTitle}>WE&apos;RE<br />HIRING<span>↘</span></h2>
        <div className={s.recruitGrid}>
          <p className={s.recruitLead}>病院の外にも、看護の仕事がある。看護師・PT・OTを募集しています。</p>
          <ul className={s.recruitJobs}>
            {jobs.map((j) => (
              <li key={j.role + j.type}>
                <span>{j.role}／{j.type}</span>
                <span>{j.salary}</span>
              </li>
            ))}
            <li className={s.small}>※ 給与はデモ用の例示です</li>
          </ul>
          <Link href="/nursing/recruit/" className={s.btn}>採用情報を見る →</Link>
        </div>
      </section>

      <footer className={s.footer}>
        <span>LUMINA® Home Nursing</span>
        <span>{station.address}</span>
        <span>TEL {station.tel}</span>
      </footer>
    </div>
  );
}
