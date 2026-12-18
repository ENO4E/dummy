import type { Metadata } from "next";
import Link from "next/link";
import s from "./b.module.css";
import DemoBar from "../_shared/DemoBar";
import DummyPhoto from "../_shared/DummyPhoto";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";
import { flow, jobs, services, station, voices } from "../_shared/data";

export const metadata: Metadata = { title: "B案 Bento Cool" };

const icons = ["✚", "↻", "☾", "☺"];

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
          <a href="#team">チーム</a>
          <a href="#flow">ご利用の流れ</a>
          <a href="#recruit" className={s.navRecruit}>採用情報</a>
        </nav>
      </header>

      <section className={s.bento}>
        <div className={`${s.tile} ${s.tMain}`}>
          <span className={s.badge}>訪問看護ステーション</span>
          <svg className={s.spark} viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3v34M3 20h34M8 8l24 24M32 8 8 32" /></svg>
          <span className={s.bubbleDeco} aria-hidden="true" />
          <h1>
            看護を、
            <br />
            <span className={s.grad}>家まで届ける。</span>
          </h1>
          <p>看護師とリハビリ職がご自宅を訪問し、医療的ケア・リハビリ・看取りまで、住み慣れた家での暮らしを支えます。</p>
        </div>
        <DummyPhoto label="ご自宅で利用者さんの手を取る看護師" tone="mono" cool className={`${s.tile} ${s.tPhoto}`} />
        <div className={`${s.tile} ${s.t24}`}>
          <span className={s.big}><CountUp to={24} duration={1400} /><small>h</small></span>
          <p><CountUp to={365} duration={1800} />日、緊急時の電話相談と訪問に対応</p>
          <span className={s.clock} aria-hidden="true"><i /></span>
        </div>
        <div className={`${s.tile} ${s.tTeam}`}>
          <div className={s.avatars}>
            {["看", "看", "PT", "OT", "+11"].map((a, i) => (
              <span key={i} style={{ animationDelay: `${i * 0.25}s` }}>{a}</span>
            ))}
          </div>
          <p>看護師・理学療法士・作業療法士のチーム</p>
        </div>
        <div className={`${s.tile} ${s.tArea}`}>
          <p className={s.label}>訪問エリア</p>
          <p className={s.area}>{station.area}</p>
          <div className={s.map} aria-hidden="true" />
        </div>
        <Link href="#recruit" className={`${s.tile} ${s.tRecruit}`}>
          <span className={s.live}><i className={s.liveDot} />募集中</span>
          <p>看護師・PT・OT<br />一緒に働きませんか</p>
          <span className={s.arrow}>↗</span>
        </Link>
      </section>

      <section id="services" className={s.section}>
        <Reveal variant="up"><h2 className={s.h2}>ご自宅でできること</h2></Reveal>
        <div className={s.grid4}>
          {services.map((v, i) => (
            <Reveal key={v.no} variant="zoom" delay={i * 110}>
              <article className={`${s.card} ${s.lift}`}>
                <span className={s.icon}>{icons[i]}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="team" className={s.section}>
        <Reveal variant="up"><h2 className={s.h2}>チームの雰囲気</h2></Reveal>
        <div className={s.teamGrid}>
          <Reveal variant="zoom" className={s.tg1}>
            <DummyPhoto label="朝のミーティング" tone="mono" cool className={`${s.tgFill} ${s.lift}`} />
          </Reveal>
          <Reveal variant="zoom" delay={120}>
            <div className={`${s.card} ${s.tgQuote} ${s.lift}`}>
              <p className={s.quote}>「{voices[1].text}」</p>
              <p className={s.who}>{voices[1].name}・{voices[1].years}</p>
            </div>
          </Reveal>
          <Reveal variant="zoom" delay={240}>
            <DummyPhoto label="休憩スペースで談笑" tone="mono" cool className={`${s.tgFill} ${s.lift}`} />
          </Reveal>
          <Reveal variant="zoom" delay={360}>
            <DummyPhoto label="電動自転車で訪問へ" tone="mono" cool className={`${s.tgFill} ${s.lift}`} />
          </Reveal>
          <Reveal variant="zoom" delay={480}>
            <div className={`${s.card} ${s.tgQuote} ${s.lift}`}>
              <p className={s.quote}>「{voices[2].text}」</p>
              <p className={s.who}>{voices[2].name}・{voices[2].years}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="flow" className={s.section}>
        <Reveal variant="up"><h2 className={s.h2}>ご利用の流れ</h2></Reveal>
        <ol className={s.flow}>
          {flow.map((f, i) => (
            <li key={f.step}>
              <Reveal variant="zoom" delay={i * 130} className={s.flowCard}>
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

      <section id="recruit" className={s.section}>
        <div className={s.recruit}>
          <Reveal variant="zoom" className={s.recruitHead}>
            <span className={s.live}><i className={s.liveDot} />募集中</span>
            <h2>あなたの看護を、地域の暮らしの中で。</h2>
            <p>同行訪問は1〜3か月。直行直帰・時短・週3日パートなど、働き方を選べます。</p>
            <Link href="/hp/nursing/recruit/" className={s.btn}>採用ページへ</Link>
          </Reveal>
          <div className={s.recruitJobs}>
            {jobs.map((j, i) => (
              <Reveal key={j.role + j.type} variant="left" delay={i * 90}>
                <div className={`${s.job} ${s.lift}`}>
                  <span>{j.type}</span>
                  <h3>{j.role}</h3>
                  <p>{j.salary}</p>
                </div>
              </Reveal>
            ))}
            <p className={s.note}>※ 給与はデモ用の例示です</p>
          </div>
        </div>
      </section>

      <footer className={s.footer}>
        <p><strong>ルミナ訪問看護ステーション</strong></p>
        <p>{station.address}</p>
        <p>TEL {station.tel}・{station.hours}</p>
      </footer>
    </div>
  );
}
