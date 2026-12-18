import type { Metadata } from "next";
import Link from "next/link";
import s from "../e.module.css";
import u from "../sub.module.css";
import DummyPhoto from "../../_shared/DummyPhoto";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import { day, recruitStats, voices } from "../../_shared/data";
import { Marquee, NextPage, PageHead, Rule } from "../parts";

export const metadata: Metadata = { title: "スタッフ | E案 Swiss Cool" };

const roles = ["Nurse", "Physical Therapist", "Nurse"];

// "98%" → 98 と "%" に分けて、数字だけ数え上げる
function splitStat(v: string) {
  const n = parseFloat(v);
  return { n: Number.isFinite(n) ? n : 0, unit: v.replace(/^[\d.]+/, "") };
}

export default function DesignEStaff() {
  return (
    <>
      <PageHead no="03" en="PEOPLE" jp="スタッフ紹介" lead="病棟から転職してきた看護師、回復期病院で経験を積んだ理学療法士、新卒で入った看護師。いろいろな背景を持つスタッフが、チームで利用者さんを支えています。" />

      <section className={u.staff}>
        {voices.map((v, i) => (
          <article key={v.name} className={`${u.person} ${i % 2 ? u.personRev : ""}`}>
            <Reveal variant="clip" className={u.personPhotoWrap}>
              <DummyPhoto label={v.name} tone="mono" cool className={u.personPhoto} />
            </Reveal>
            <div className={u.personText}>
              <span className={u.personNo}>{String(i + 1).padStart(2, "0")}</span>
              <span className={`${s.mono} ${u.lab}`}>{roles[i]} — {v.years}</span>
              <Reveal variant="up"><blockquote className={u.quote}>“{v.text}”</blockquote></Reveal>
              <p className={u.personName}>{v.name}</p>
            </div>
          </article>
        ))}
      </section>

      <Marquee words={["A DAY OF NURSE", "看護師の1日", "8:30 — 17:30", "直行直帰OK", "記録はタブレットで"]} />

      <section className={s.section}>
        <div className={s.secHead}>
          <span className={s.secNo}>A</span>
          <Reveal variant="left"><h2>看護師の1日<small>A day</small></h2></Reveal>
        </div>
        <Rule />
        <ol className={u.timeline}>
          {day.map((d, i) => (
            <li key={d.time}>
              <Reveal variant="up" delay={i * 80}>
                <div className={u.tlRow}>
                  <span className={u.tlTime}>{d.time}</span>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.section}>
        <div className={s.secHead}>
          <span className={s.secNo}>B</span>
          <Reveal variant="left"><h2>働く環境<small>Workstyle</small></h2></Reveal>
        </div>
        <Rule />
        <div className={u.figures}>
          {recruitStats.map((r, i) => {
            const { n, unit } = splitStat(r.value);
            return (
              <Reveal key={r.label} variant="up" delay={i * 100}>
                <div className={u.figure}>
                  <span className={`${s.mono} ${u.lab}`}>0{i + 1}</span>
                  <b><CountUp to={n} duration={1400 + i * 200} /><small>{unit}</small></b>
                  <span>{r.label}</span>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className={u.note}>※ 数字はデモ用の例示です</p>
        <div className={u.joinRow}>
          <p>このチームで、一緒に働きませんか。</p>
          <Link href="/hp/nursing/recruit/" className={u.joinBtn}>
            <span className={s.roll} data-t="採用情報を見る ↗"><span>採用情報を見る →</span></span>
          </Link>
        </div>
      </section>

      <NextPage href="/hp/nursing/e/flow/" en="FLOW" jp="ご利用の流れ・よくある質問へ" />
    </>
  );
}
