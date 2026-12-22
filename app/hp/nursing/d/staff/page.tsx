import type { Metadata } from "next";
import Link from "next/link";
import s from "../d.module.css";
import u from "../sub.module.css";
import DummyPhoto from "../../_shared/DummyPhoto";
import CountUp from "../../../_shared/CountUp";
import { day, interviews, recruitPoints, recruitStats, voices } from "../../_shared/data";
import { Bubbles, Marquee, Wave } from "../parts";
import Pop from "../Pop";

export const metadata: Metadata = { title: "なかまたち | D案 Organic" };

const blobColors = ["#ffe39a", "#c8ecd5", "#ffd3c8"];
const statColors = ["#ffc83d", "#c8ecd5", "#ff8a73", "#ffd9e0"];
const pointColors = ["#fff1c2", "#e3f5e9", "#ffe5dd", "#ffe9ee"];
const dayIcons = ["☀", "🚲", "🍙", "📋", "💬", "🌙"];

// "98%" → 98 と "%" に分けて、数字だけ数え上げる
function splitStat(v: string) {
  const n = parseFloat(v);
  return { n: Number.isFinite(n) ? n : 0, unit: v.replace(/^[\d.]+/, "") };
}

export default function DesignDStaff() {
  return (
    <>
      <section className={u.pageHero}>
        <div>
          <p className={s.bubble}>なかまたち</p>
          <h1 className={u.pageTitle}>
            <span className={s.drop}>いろんな</span>
            <br />
            <span className={s.drop}><span className={s.u2}>やさしさ</span>が、</span>
            <br />
            <span className={s.drop}>あつまってます。</span>
          </h1>
          <p className={s.heroLead}>
            病院の病棟からきた看護師、リハビリの先生、新卒の看護師。それぞれちがう経験をもつなかまが、毎朝おなじテーブルで利用者さんのことを話しあっています。
          </p>
        </div>
        <div className={u.pageArt}>
          <div className={s.blobBack} aria-hidden="true" />
          <DummyPhoto label="みんなで集合写真" tone="apricot" className={s.blobPhoto} />
          <DummyPhoto label="休憩スペースで談笑" tone="peach" className={s.blobSmall} />
          <span className={`${s.sticker} ${s.st2} ${u.float}`}>12人の<br />なかま</span>
          <svg className={s.spark} viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2v36M2 20h36M7 7l26 26M33 7 7 33" /></svg>
          <Bubbles />
        </div>
      </section>

      <Marquee words={["看護師", "理学療法士", "作業療法士", "チームでケア", "同行訪問", "直行直帰"]} />

      <section className={s.section}>
        <h2 className={s.h2}><span>なかまの声</span></h2>
        <div className={u.voices}>
          {interviews.map((v, i) => (
            <article key={v.name} className={`${u.voice} ${i % 2 ? u.voiceRev : ""}`}>
              <div className={u.voiceArt}>
                <div className={u.detailBlob} style={{ background: blobColors[i] }} aria-hidden="true" />
                <DummyPhoto label={`${v.name}の写真`} tone={v.tone} className={u.detailPhoto} />
              </div>
              <Pop className={u.voiceText} delay={120}>
                <p className={u.voiceCatch}>{v.catch}</p>
                <p className={u.voiceBody}>{voices[i]?.text}</p>
                <p className={u.voiceName}>
                  <strong>{v.name}</strong>
                  <small>{v.meta}</small>
                </p>
              </Pop>
            </article>
          ))}
        </div>
        <p className={u.note}>※ 登場する人物はすべて架空です</p>
      </section>

      <Wave fill="#fff4dc" />
      <section className={`${s.section} ${s.cream}`}>
        <h2 className={s.h2}><span>なかまの1日</span></h2>
        {/* お日さまが朝から夕方まで空をわたっていく */}
        <div className={u.sky} aria-hidden="true">
          <span className={u.skyArc} />
          <span className={u.sunArm}><span className={u.sunBall} /></span>
          <span className={`${u.hill} ${u.hill1}`} />
          <span className={`${u.hill} ${u.hill2}`} />
          <span className={u.house}><i /></span>
        </div>
        <ol className={u.day}>
          {day.map((d, i) => (
            <li key={d.time}>
              <Pop delay={i * 90} className={u.dayCard}>
                <span className={u.dayTime}>{dayIcons[i]} {d.time}</span>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </Pop>
            </li>
          ))}
        </ol>
      </section>
      <Wave fill="#fff4dc" flip />

      <section className={s.section}>
        <h2 className={s.h2}><span>はたらきやすさ、数字で</span></h2>
        <ul className={u.numbers}>
          {recruitStats.map((r, i) => {
            const { n, unit } = splitStat(r.value);
            return (
              <li key={r.label} style={{ background: statColors[i], animationDelay: `${i * -1.1}s` }}>
                <b><CountUp to={n} duration={1200 + i * 250} /><small>{unit}</small></b>
                <span>{r.label}</span>
              </li>
            );
          })}
        </ul>
        <p className={u.note}>※ 数字はデモ用の例示です</p>
      </section>

      <section className={`${s.section} ${u.pointsSection}`}>
        <h2 className={s.h2}><span>たっくすの、はたらきかた</span></h2>
        <div className={u.points}>
          {recruitPoints.map((p, i) => (
            <Pop key={p.title} delay={i * 110} className={u.point} style={{ background: pointColors[i] }}>
              <span className={s.svcNo}>{String(i + 1).padStart(2, "0")}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </Pop>
          ))}
        </div>
      </section>

      <Marquee reverse words={["見学だけでもOK", "ブランクがあっても", "週2日から", "なかま募集中"]} />

      <section className={u.cta}>
        <div className={u.ctaInner}>
          <p className={s.bubble}>なかま募集中！</p>
          <h2 className={s.recruitTitle}>あなたの「やさしい」を、<br />地域で活かそう。</h2>
          <p className={s.small}>見学・カジュアル面談だけでも大歓迎です</p>
          <div className={u.ctaBtns}>
            <Link href="/hp/nursing/recruit/" className={s.btn}>採用情報をみる</Link>
            <Link href="/hp/nursing/d/about/" className={u.btnGhost}>ステーション案内へ</Link>
          </div>
        </div>
      </section>
    </>
  );
}
