import type { Metadata } from "next";
import Link from "next/link";
import { Shippori_Mincho } from "next/font/google";
import s from "./a.module.css";
import DemoBar from "../../_nursing-shared/DemoBar";
import DummyPhoto from "../../_nursing-shared/DummyPhoto";
import { flow, jobs, services, station, voices } from "../../nursing/data";

export const metadata: Metadata = { title: "A案 Editorial" };

const mincho = Shippori_Mincho({ weight: ["500", "700"], subsets: ["latin"], preload: false, display: "swap" });

export default function DesignA() {
  return (
    <div className={`${s.site} ${mincho.className}`}>
      <DemoBar current="a" />
      <header className={s.header}>
        <Link href="/nursing-designs/a/" className={s.logo}>
          ルミナ<small>訪問看護ステーション</small>
        </Link>
        <nav className={s.nav}>
          <a href="#about">私たちについて</a>
          <a href="#services">できること</a>
          <a href="#flow">ご利用の流れ</a>
          <a href="#recruit" className={s.navRecruit}>採用情報</a>
        </nav>
      </header>

      <section className={s.hero}>
        <h1 className={s.heroTitle}>
          <span>住み慣れた家で、</span>
          <span>その人らしく。</span>
        </h1>
        <DummyPhoto label="窓辺で利用者さんと話す看護師" tone="sand" className={s.heroPhoto} />
        <div className={s.heroSide}>
          <p className={s.heroKicker}>Home Nursing Station</p>
          <p className={s.heroLead}>
            ルミナは、看護師とリハビリ職がご自宅に伺う
            <strong>訪問看護ステーション</strong>
            です。医療的ケアから看取りまで、暮らしの場で支えます。
          </p>
          <dl className={s.heroFacts}>
            <div><dt>対応</dt><dd>24時間 365日</dd></div>
            <div><dt>職種</dt><dd>看護師・PT・OT</dd></div>
            <div><dt>地域</dt><dd>{station.area}</dd></div>
          </dl>
        </div>
      </section>

      <section id="about" className={s.about}>
        <p className={s.num}>01 — About</p>
        <div className={s.aboutGrid}>
          <h2 className={s.h2}>
            家には、
            <br />
            その人の物語がある。
          </h2>
          <div>
            <p>訪問看護は、看護師などがご自宅に伺い、主治医の指示のもとで看護やリハビリを行うサービスです。医療保険・介護保険のどちらでもご利用いただけます。</p>
            <p>処置の正確さと同じくらい、その人の暮らしのリズムを大切に。台所の匂いや窓からの景色まで含めて、看護だと考えています。</p>
          </div>
        </div>
      </section>

      <section id="services" className={s.services}>
        <p className={s.num}>02 — Services</p>
        <h2 className={s.h2}>ご自宅でできること</h2>
        <ol className={s.list}>
          {services.map((v) => (
            <li key={v.no}>
              <span className={s.listNo}>{v.no}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.team}>
        <DummyPhoto label="朝のミーティング" tone="mono" className={s.teamPhoto1} />
        <figure className={s.quote}>
          <blockquote>{voices[0].text}</blockquote>
          <figcaption>— {voices[0].name}（{voices[0].years}）</figcaption>
        </figure>
        <DummyPhoto label="訪問カバンを手にするスタッフ" tone="sand" className={s.teamPhoto2} />
      </section>

      <section id="flow" className={s.flow}>
        <p className={s.num}>03 — Flow</p>
        <h2 className={s.h2}>ご利用の流れ</h2>
        <ol className={s.flowList}>
          {flow.map((f) => (
            <li key={f.step}>
              <span>{f.step}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="recruit" className={s.recruit}>
        <div className={s.recruitText}>
          <p className={s.num}>04 — Recruit</p>
          <h2 className={s.h2}>
            病院の外にも、
            <br />
            看護の仕事がある。
          </h2>
          <ul className={s.jobs}>
            {jobs.map((j) => (
              <li key={j.role + j.type}>
                <span>{j.role}（{j.type}）</span>
                <span>{j.salary}</span>
              </li>
            ))}
          </ul>
          <p className={s.small}>※ 給与はデモ用の例示です。</p>
          <Link href="/nursing/recruit/" className={s.btn}>採用情報を見る</Link>
        </div>
        <DummyPhoto label="同行訪問に向かう二人" tone="peach" className={s.recruitPhoto} />
      </section>

      <footer className={s.footer}>
        <p className={s.footerLogo}>ルミナ訪問看護ステーション</p>
        <p>{station.address}　TEL {station.tel}</p>
        <p>{station.hours}</p>
      </footer>
    </div>
  );
}
