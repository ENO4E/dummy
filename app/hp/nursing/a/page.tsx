import type { Metadata } from "next";
import Link from "next/link";
import s from "./a.module.css";
import DummyPhoto from "../_shared/DummyPhoto";
import Reveal from "../../_shared/Reveal";
import { Rule, VerticalTitle, slow } from "./parts";
import { flow, jobs, services, station, voices } from "../_shared/data";

export const metadata: Metadata = { title: "A案 Editorial" };

const titleLines = ["住み慣れた家で、", "その人らしく。"];

export default function DesignA() {
  return (
    <>
      <section className={s.hero}>
        <VerticalTitle lines={titleLines} />
        <div className={s.heroArt}>
          <Reveal variant="clip" delay={200} style={{ transitionDuration: "1.8s" }}>
            <DummyPhoto label="窓辺で利用者さんと話す看護師" tone="sand" className={s.heroPhoto} />
          </Reveal>
          <svg className={s.seal} viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <path id="a-seal" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
            </defs>
            <text>
              <textPath href="#a-seal">HOME NURSING STATION · LUMINA · CARE AT HOME ·</textPath>
            </text>
            <circle cx="60" cy="60" r="3" />
          </svg>
        </div>
        <Reveal variant="fade" delay={900} style={slow} className={s.heroSide}>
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
        </Reveal>
      </section>

      <section id="about" className={s.about}>
        <Rule />
        <p className={s.num}>01 — About</p>
        <div className={s.aboutGrid}>
          <Reveal variant="fade" style={slow}>
            <h2 className={s.h2}>
              家には、
              <br />
              その人の物語がある。
            </h2>
          </Reveal>
          <Reveal variant="up" delay={300} style={slow}>
            <p>訪問看護は、看護師などがご自宅に伺い、主治医の指示のもとで看護やリハビリを行うサービスです。医療保険・介護保険のどちらでもご利用いただけます。</p>
            <p>処置の正確さと同じくらい、その人の暮らしのリズムを大切に。台所の匂いや窓からの景色まで含めて、看護だと考えています。</p>
          </Reveal>
        </div>
      </section>

      <section id="services" className={s.services}>
        <Rule />
        <p className={s.num}>02 — Services</p>
        <Reveal variant="fade" style={slow}>
          <h2 className={s.h2}>ご自宅でできること</h2>
        </Reveal>
        <Rule dark />
        <ol className={s.list}>
          {services.map((v, i) => (
            <li key={v.no}>
              <Reveal variant="fade" delay={i * 160} style={slow}>
                <div className={s.listRow}>
                  <span className={s.listNo}>{v.no}</span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              </Reveal>
              <Rule delay={i * 160 + 200} />
            </li>
          ))}
        </ol>
        <Reveal variant="fade" delay={300} style={slow}>
          <Link href="/hp/nursing/a/services/" className={s.more}>ひとつずつ、詳しく読む</Link>
        </Reveal>
      </section>

      <section className={s.team}>
        <Reveal variant="clip" style={{ transitionDuration: "1.6s" }}>
          <DummyPhoto label="朝のミーティング" tone="mono" className={s.teamPhoto1} />
        </Reveal>
        <Reveal variant="fade" delay={400} style={{ transitionDuration: "2s" }}>
          <figure className={s.quote}>
            <blockquote>{voices[0].text}</blockquote>
            <figcaption>— {voices[0].name}（{voices[0].years}）</figcaption>
          </figure>
        </Reveal>
        <Reveal variant="clip" delay={700} style={{ transitionDuration: "1.6s" }} className={s.teamEnd}>
          <DummyPhoto label="訪問カバンを手にするスタッフ" tone="sand" className={s.teamPhoto2} />
        </Reveal>
      </section>

      <section id="flow" className={s.flow}>
        <Rule />
        <p className={s.num}>03 — Flow</p>
        <Reveal variant="fade" style={slow}>
          <h2 className={s.h2}>ご利用の流れ</h2>
        </Reveal>
        <ol className={s.flowList}>
          {flow.map((f, i) => (
            <li key={f.step}>
              <Reveal variant="up" delay={i * 220} style={slow}>
                <span>{f.step}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal variant="fade" delay={300} style={slow}>
          <Link href="/hp/nursing/a/about/" className={s.more}>ステーションの場所と、私たちのこと</Link>
        </Reveal>
      </section>

      <section id="recruit" className={s.recruit}>
        <div className={s.recruitText}>
          <p className={s.num}>04 — Recruit</p>
          <Reveal variant="fade" style={slow}>
            <h2 className={s.h2}>
              病院の外にも、
              <br />
              看護の仕事がある。
            </h2>
          </Reveal>
          <ul className={s.jobs}>
            {jobs.map((j) => (
              <li key={j.role + j.type}>
                <span>{j.role}（{j.type}）</span>
                <span>{j.salary}</span>
              </li>
            ))}
          </ul>
          <p className={s.small}>※ 給与はデモ用の例示です。</p>
          <Link href="/hp/nursing/recruit/" className={s.btn}>採用情報を見る</Link>
        </div>
        <Reveal variant="clip" style={{ transitionDuration: "1.8s" }} className={s.recruitArt}>
          <DummyPhoto label="同行訪問に向かう二人" tone="peach" className={s.recruitPhoto} />
        </Reveal>
      </section>

    </>
  );
}
