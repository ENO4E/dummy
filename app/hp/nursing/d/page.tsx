import type { Metadata } from "next";
import Link from "next/link";
import s from "./d.module.css";
import DummyPhoto from "../_shared/DummyPhoto";
import { flow, jobs, services, station, voices } from "../_shared/data";
import { Bubbles, Marquee, Wave } from "./parts";
import Pop from "./Pop";

export const metadata: Metadata = { title: "D案 Organic" };

const svcColors = ["#ffe39a", "#c8ecd5", "#ffd3c8", "#ffd9e0"];

export default function DesignD() {
  return (
    <>
      <section className={s.hero}>
        <div className={s.heroText}>
          <p className={s.bubble}>こんにちは、訪問看護です！</p>
          <h1 className={s.heroTitle}>
            <span className={s.drop}>おうちで</span>
            <br />
            <span className={s.drop}><span className={s.u1}>すごす</span>を、</span>
            <br />
            <span className={s.drop}><span className={s.u2}>まるごと</span>応援。</span>
          </h1>
          <p className={s.heroLead}>
            看護師さんとリハビリの先生が、あなたのおうちに伺います。お薬や体のケア、リハビリ、ご家族の相談まで。赤ちゃんからお年寄りまで、地域のみんなの「おうち時間」を支える訪問看護ステーションです。
          </p>
        </div>
        <div className={s.heroArt}>
          <div className={s.blobBack} aria-hidden="true" />
          <DummyPhoto label="お子さんと遊びながらケアをする看護師" tone="lemon" className={s.blobPhoto} />
          <DummyPhoto label="笑顔のスタッフ" tone="apricot" className={s.blobSmall} />
          <span className={`${s.sticker} ${s.st1}`}>24時間<br />あんしん</span>
          <span className={`${s.sticker} ${s.st2}`}>赤ちゃんから<br />お年寄りまで</span>
          <svg className={s.spark} viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2v36M2 20h36M7 7l26 26M33 7 7 33" /></svg>
          <Bubbles />
        </div>
      </section>

      <Marquee />

      <section id="services" className={s.section}>
        <h2 className={s.h2}><span>おうちでできること</span></h2>
        <div className={s.svc}>
          {services.map((v, i) => (
            <Pop key={v.no} delay={i * 110} style={{ background: svcColors[i] }} className={s.svcCard}>
              <span className={s.svcNo}>{v.no}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </Pop>
          ))}
        </div>
        <p className={s.more}><Link href="/hp/nursing/d/services/" className={s.moreBtn}>できることを、もっとくわしく →</Link></p>
      </section>

      <Wave fill="#fff4dc" />
      <section id="team" className={`${s.section} ${s.cream}`}>
        <h2 className={s.h2}><span>なかまたち</span></h2>
        <div className={s.team}>
          {voices.map((v, i) => (
            <Pop key={v.name} delay={i * 140}>
              <figure className={s.member}>
                <DummyPhoto label={`${v.name}の写真`} tone={(["peach", "rose", "apricot"] as const)[i]} className={s.memberPhoto} />
                <figcaption>
                  <strong>{v.name}</strong>
                  <small>{v.years}</small>
                  <p>{v.text}</p>
                </figcaption>
              </figure>
            </Pop>
          ))}
        </div>
        <p className={s.more}><Link href="/hp/nursing/d/staff/" className={s.moreBtn}>なかまのこと、もっと見る →</Link></p>
      </section>
      <Wave fill="#fff4dc" flip />

      <section id="flow" className={s.section}>
        <h2 className={s.h2}><span>ご利用の流れ</span></h2>
        <ol className={s.flow}>
          {flow.map((f, i) => (
            <li key={f.step}>
              <Pop delay={i * 120}>
                <span className={s.flowNum}>{i + 1}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Pop>
            </li>
          ))}
        </ol>
        <p className={s.tel}>📞 {station.tel}　<small>{station.hours}</small></p>
        <p className={s.more}><Link href="/hp/nursing/d/flow/" className={s.moreBtn}>ご利用の流れ・よくある質問へ →</Link></p>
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
            <Link href="/hp/nursing/recruit/" className={s.btn}>採用情報をみる</Link>
          </div>
          <DummyPhoto label="みんなでピース！集合写真" tone="peach" className={s.recruitPhoto} />
        </div>
      </section>

    </>
  );
}
