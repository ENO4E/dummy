import type { Metadata } from "next";
import Link from "next/link";
import s from "./c.module.css";
import DemoBar from "../../_nursing-shared/DemoBar";
import DummyPhoto from "../../_nursing-shared/DummyPhoto";
import { day, flow, services, station, voices } from "../../nursing/data";

export const metadata: Metadata = { title: "C案 Cinematic" };

const tones = ["sky", "sand", "sage", "peach", "lemon", "mono"] as const;

export default function DesignC() {
  return (
    <div className={s.site}>
      <DemoBar current="c" />
      <section className={s.hero}>
        <DummyPhoto label="夕暮れ、訪問先へ向かう看護師の後ろ姿（全画面写真）" tone="night" className={s.heroBg} />
        <div className={s.shade} aria-hidden="true" />
        <header className={s.header}>
          <Link href="/nursing-designs/c/" className={s.logo}>LUMINA<small>訪問看護ステーション</small></Link>
          <nav className={s.nav}>
            <a href="#story">私たちのこと</a>
            <a href="#services">できること</a>
            <a href="#flow">ご利用の流れ</a>
            <a href="#recruit" className={s.navRecruit}>採用情報</a>
          </nav>
        </header>
        <div className={s.heroBody}>
          <p className={s.time}>17:42 — 今日、最後の訪問へ。</p>
          <h1 className={s.heroTitle}>
            今日も、
            <br />
            誰かの「ただいま」を守る。
          </h1>
          <p className={s.heroLead}>
            看護師とリハビリ職がご自宅に伺う、<strong>訪問看護ステーション</strong>です。
            <br />
            医療的ケア・リハビリ・看取りまで、24時間365日、暮らしの場で支えます。
          </p>
        </div>
        <a href="#story" className={s.scroll}>SCROLL</a>
      </section>

      <section id="story" className={s.story}>
        <p className={s.eyebrow}>OUR STORY</p>
        <h2 className={s.h2}>病院でも、施設でもなく。<br />その人の家で、看護をする。</h2>
        <p className={s.lead}>
          訪問看護は、看護師などがご自宅に伺い、主治医の指示のもとで看護やリハビリを行うサービスです。医療保険・介護保険のどちらでも利用できます。私たちは、台所の匂いや窓からの景色まで含めて、その人の暮らしを支えたいと考えています。
        </p>
      </section>

      <section className={s.reel} aria-label="ある一日">
        <div className={s.reelTrack}>
          {day.map((d, i) => (
            <figure key={d.time} className={s.frame}>
              <DummyPhoto label={d.title} tone={tones[i % tones.length]} className={s.framePhoto} hideLabel />
              <figcaption>
                <time>{d.time}</time>
                <strong>{d.title}</strong>
                <span>{d.text}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className={s.reelHint}>← 横にスクロールして、ある一日を見る →</p>
      </section>

      <section id="services" className={s.services}>
        <p className={s.eyebrow}>SERVICES</p>
        <h2 className={s.h2}>ご自宅でできること</h2>
        <div className={s.svcGrid}>
          {services.map((v) => (
            <article key={v.no}>
              <span>{v.no}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={s.voice}>
        <DummyPhoto label="利用者さんと笑い合う看護師（全幅写真）" tone="sand" className={s.voiceBg} />
        <div className={s.shadeLight} aria-hidden="true" />
        <figure className={s.voiceBody}>
          <blockquote>「{voices[0].text}」</blockquote>
          <figcaption>{voices[0].name}／{voices[0].years}</figcaption>
        </figure>
      </section>

      <section id="flow" className={s.flowSec}>
        <p className={s.eyebrow}>FLOW</p>
        <h2 className={s.h2}>ご利用の流れ</h2>
        <ol className={s.flow}>
          {flow.map((f) => (
            <li key={f.step}>
              <span>{f.step}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ol>
        <p className={s.tel}>ご相談 <strong>{station.tel}</strong> <small>{station.hours}</small></p>
      </section>

      <section id="recruit" className={s.recruit}>
        <DummyPhoto label="先輩と並んで歩く新人看護師（全幅写真）" tone="night" className={s.heroBg} />
        <div className={s.shade} aria-hidden="true" />
        <div className={s.recruitBody}>
          <p className={s.eyebrow}>RECRUIT</p>
          <h2 className={s.recruitTitle}>病院の外にも、<br />看護の仕事がある。</h2>
          <p>看護師・理学療法士・作業療法士を募集しています。まずは同行見学から。</p>
          <Link href="/nursing/recruit/" className={s.btn}>採用情報を見る　→</Link>
        </div>
      </section>

      <footer className={s.footer}>
        <p className={s.footerLogo}>LUMINA</p>
        <p>ルミナ訪問看護ステーション　{station.address}</p>
      </footer>
    </div>
  );
}
