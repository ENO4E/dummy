import type { Metadata } from "next";
import Link from "next/link";
import s from "./c.module.css";
import DemoBar from "../_shared/DemoBar";
import DummyPhoto from "../_shared/DummyPhoto";
import Reveal from "../../_shared/Reveal";
import { day, flow, services, station, voices } from "../_shared/data";

export const metadata: Metadata = { title: "C案 Cinematic" };

const tones = ["rose", "sand", "apricot", "peach", "lemon", "mono"] as const;

// 夕暮れの街に灯る窓あかり（位置・瞬く速さ・遅れ）
const lights = [
  [8, 58, 3.1, 0], [14, 64, 4.2, 1.2], [21, 55, 2.7, 0.4], [27, 61, 5.1, 2.1], [33, 52, 3.6, 0.8],
  [62, 57, 4.4, 1.6], [68, 63, 2.9, 0.2], [74, 54, 3.8, 2.6], [81, 60, 4.9, 1], [88, 56, 3.3, 0.6],
  [92, 66, 4.6, 1.9], [4, 68, 3.9, 2.4],
];
const reelWords = ["17:42", "ただいま", "今日、最後の訪問へ", "24時間365日", "暮らしの場で", "おかえりなさい"];

export default function DesignC() {
  return (
    <div className={s.site}>
      <DemoBar current="c" />
      <section className={s.hero}>
        <DummyPhoto label="夕暮れ、訪問先へ向かう看護師の後ろ姿（全画面写真）" tone="night" className={s.heroBg} />
        <div className={s.lights} aria-hidden="true">
          {lights.map(([x, y, d, w], i) => (
            <i key={i} style={{ left: `${x}%`, top: `${y}%`, animationDuration: `${d}s`, animationDelay: `${w}s` }} />
          ))}
        </div>
        <div className={s.shade} aria-hidden="true" />
        <div className={s.dust} aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <header className={s.header}>
          <Link href="/hp/nursing/c/" className={s.logo}>LUMINA<small>訪問看護ステーション</small></Link>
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
        <a href="#story" className={s.scroll}>SCROLL<span className={s.scrollLine} aria-hidden="true" /></a>
      </section>

      <div className={s.band} aria-hidden="true">
        <div className={s.bandTrack}>
          {[...reelWords, ...reelWords].map((w, i) => (
            <span key={i}>{w}<i>✦</i></span>
          ))}
        </div>
      </div>

      <section id="story" className={s.story}>
        <Reveal variant="fade"><p className={s.eyebrow}>OUR STORY</p></Reveal>
        <Reveal variant="up" delay={150} style={{ transitionDuration: "1.4s" }}>
          <h2 className={s.h2}>病院でも、施設でもなく。<br />その人の家で、看護をする。</h2>
        </Reveal>
        <Reveal variant="fade" delay={500} style={{ transitionDuration: "1.6s" }}>
        <p className={s.lead}>
          訪問看護は、看護師などがご自宅に伺い、主治医の指示のもとで看護やリハビリを行うサービスです。医療保険・介護保険のどちらでも利用できます。私たちは、台所の匂いや窓からの景色まで含めて、その人の暮らしを支えたいと考えています。
        </p>
        </Reveal>
      </section>

      <section className={s.reel} aria-label="ある一日">
        <div className={s.reelTrack}>
          {day.map((d, i) => (
            <figure key={d.time} className={s.frame}>
              <Reveal variant="clip" delay={i * 140}>
                <DummyPhoto label={d.title} tone={tones[i % tones.length]} className={s.framePhoto} hideLabel />
              </Reveal>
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
        <Reveal variant="fade"><p className={s.eyebrow}>SERVICES</p></Reveal>
        <Reveal variant="up" delay={150}><h2 className={s.h2}>ご自宅でできること</h2></Reveal>
        <div className={s.svcGrid}>
          {services.map((v, i) => (
            <Reveal key={v.no} variant="up" delay={i * 150} className={s.svcCell}>
              <article>
                <span>{v.no}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.voice}>
        <DummyPhoto label="利用者さんと笑い合う看護師（全幅写真）" tone="sand" className={s.voiceBg} />
        <div className={s.shadeLight} aria-hidden="true" />
        <Reveal variant="fade" style={{ transitionDuration: "2s" }} className={s.voiceWrap}>
          <figure className={s.voiceBody}>
            <blockquote>「{voices[0].text}」</blockquote>
            <figcaption>{voices[0].name}／{voices[0].years}</figcaption>
          </figure>
        </Reveal>
      </section>

      <section id="flow" className={s.flowSec}>
        <Reveal variant="fade"><p className={s.eyebrow}>FLOW</p></Reveal>
        <Reveal variant="up" delay={150}><h2 className={s.h2}>ご利用の流れ</h2></Reveal>
        <ol className={s.flow}>
          {flow.map((f, i) => (
            <li key={f.step}>
              <Reveal variant="up" delay={i * 180}>
                <span>{f.step}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className={s.tel}>ご相談 <strong>{station.tel}</strong> <small>{station.hours}</small></p>
      </section>

      <section id="recruit" className={s.recruit}>
        <DummyPhoto label="先輩と並んで歩く新人看護師（全幅写真）" tone="night" className={s.heroBg} />
        <div className={s.shade} aria-hidden="true" />
        <div className={s.recruitBody}>
          <Reveal variant="fade"><p className={s.eyebrow}>RECRUIT</p></Reveal>
          <Reveal variant="up" delay={150} style={{ transitionDuration: "1.4s" }}>
            <h2 className={s.recruitTitle}>病院の外にも、<br />看護の仕事がある。</h2>
          </Reveal>
          <Reveal variant="up" delay={400}>
            <p>看護師・理学療法士・作業療法士を募集しています。まずは同行見学から。</p>
            <Link href="/hp/nursing/recruit/" className={s.btn}>採用情報を見る　→</Link>
          </Reveal>
        </div>
      </section>

      <footer className={s.footer}>
        <p className={s.footerLogo}>LUMINA</p>
        <p>ルミナ訪問看護ステーション　{station.address}</p>
      </footer>
    </div>
  );
}
