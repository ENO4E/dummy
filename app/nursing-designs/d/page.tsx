import type { Metadata } from "next";
import Link from "next/link";
import { Zen_Maru_Gothic } from "next/font/google";
import s from "./d.module.css";
import DemoBar from "../../_nursing-shared/DemoBar";
import DummyPhoto from "../../_nursing-shared/DummyPhoto";
import { flow, jobs, services, station, voices } from "../../nursing/data";

export const metadata: Metadata = { title: "D案 Organic" };

const maru = Zen_Maru_Gothic({ weight: ["500", "700", "900"], subsets: ["latin"], preload: false, display: "swap" });

const words = ["医療的ケア", "リハビリ", "ターミナルケア", "小児訪問看護", "精神科訪問看護", "24時間対応"];
const svcColors = ["#ffe39a", "#c8ecd5", "#ffd3c8", "#d4e6ff"];

function Wave({ fill, flip = false }: { fill: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={s.wave} style={flip ? { transform: "scaleY(-1)" } : undefined} aria-hidden="true">
      <path d="M0 40 C 240 90 480 -10 720 40 S 1200 90 1440 40 V80 H0 Z" fill={fill} />
    </svg>
  );
}

export default function DesignD() {
  return (
    <div className={`${s.site} ${maru.className}`}>
      <DemoBar current="d" />
      <header className={s.header}>
        <Link href="/nursing-designs/d/" className={s.logo}>
          <span className={s.logoSun} aria-hidden="true" />
          <span>
            <small>訪問看護ステーション</small>
            るみな
          </span>
        </Link>
        <nav className={s.nav}>
          <a href="#services">できること</a>
          <a href="#team">スタッフ</a>
          <a href="#flow">ご利用の流れ</a>
          <a href="#recruit" className={s.navRecruit}>採用情報</a>
        </nav>
      </header>

      <section className={s.hero}>
        <div className={s.heroText}>
          <p className={s.bubble}>こんにちは、訪問看護です！</p>
          <h1 className={s.heroTitle}>
            おうちで
            <br />
            <span className={s.u1}>すごす</span>を、
            <br />
            <span className={s.u2}>まるごと</span>応援。
          </h1>
          <p className={s.heroLead}>
            看護師さんとリハビリの先生が、あなたのおうちに伺います。お薬や体のケア、リハビリ、ご家族の相談まで。赤ちゃんからお年寄りまで、地域のみんなの「おうち時間」を支える訪問看護ステーションです。
          </p>
        </div>
        <div className={s.heroArt}>
          <div className={s.blobBack} aria-hidden="true" />
          <DummyPhoto label="お子さんと遊びながらケアをする看護師" tone="lemon" className={s.blobPhoto} />
          <DummyPhoto label="笑顔のスタッフ" tone="sage" className={s.blobSmall} />
          <span className={`${s.sticker} ${s.st1}`}>24時間<br />あんしん</span>
          <span className={`${s.sticker} ${s.st2}`}>赤ちゃんから<br />お年寄りまで</span>
          <svg className={s.spark} viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2v36M2 20h36M7 7l26 26M33 7 7 33" /></svg>
        </div>
      </section>

      <div className={s.marquee} aria-hidden="true">
        <div className={s.marqueeTrack}>
          {[...words, ...words].map((w, i) => (
            <span key={i}>{w}<i>✿</i></span>
          ))}
        </div>
      </div>

      <section id="services" className={s.section}>
        <h2 className={s.h2}><span>おうちでできること</span></h2>
        <div className={s.svc}>
          {services.map((v, i) => (
            <article key={v.no} style={{ background: svcColors[i] }} className={s.svcCard}>
              <span className={s.svcNo}>{v.no}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </article>
          ))}
        </div>
      </section>

      <Wave fill="#fff4dc" />
      <section id="team" className={`${s.section} ${s.cream}`}>
        <h2 className={s.h2}><span>なかまたち</span></h2>
        <div className={s.team}>
          {voices.map((v, i) => (
            <figure key={v.name} className={s.member}>
              <DummyPhoto label={`${v.name}の写真`} tone={(["peach", "sky", "sage"] as const)[i]} className={s.memberPhoto} />
              <figcaption>
                <strong>{v.name}</strong>
                <small>{v.years}</small>
                <p>{v.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <Wave fill="#fff4dc" flip />

      <section id="flow" className={s.section}>
        <h2 className={s.h2}><span>ご利用の流れ</span></h2>
        <ol className={s.flow}>
          {flow.map((f, i) => (
            <li key={f.step}>
              <span className={s.flowNum}>{i + 1}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ol>
        <p className={s.tel}>📞 {station.tel}　<small>{station.hours}</small></p>
      </section>

      <section id="recruit" className={s.recruit}>
        <div className={s.recruitInner}>
          <div>
            <p className={s.bubble}>なかま募集中！</p>
            <h2 className={s.recruitTitle}>あなたの「やさしい」を、<br />地域で活かそう。</h2>
            <ul className={s.recruitJobs}>
              {jobs.map((j) => (
                <li key={j.role + j.type}>
                  <strong>{j.role}</strong>（{j.type}）{j.salary}
                </li>
              ))}
            </ul>
            <p className={s.small}>※ 給与はデモ用の例示です</p>
            <Link href="/nursing/recruit/" className={s.btn}>採用情報をみる</Link>
          </div>
          <DummyPhoto label="みんなでピース！集合写真" tone="peach" className={s.recruitPhoto} />
        </div>
      </section>

      <footer className={s.footer}>
        <p><strong>ルミナ訪問看護ステーション</strong></p>
        <p>{station.address}</p>
      </footer>
    </div>
  );
}
