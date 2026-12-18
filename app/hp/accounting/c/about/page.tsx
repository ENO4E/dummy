import type { Metadata } from "next";
import s from "../c.module.css";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import Illust from "../../../_shared/Illust";
import Tilt from "../Tilt";
import { PageHero, SecHead } from "../parts";
import { news, office, stats, strengths } from "../../_shared/data";

export const metadata: Metadata = { title: "チーム・事務所 | C案 Startup Gradient | ソラノ会計事務所（デモ）" };

// 架空のメンバー（デモ用）
const team = [
  { initial: "IS", name: office.representative, role: "代表税理士", tags: ["相続", "事業承継"], text: "開業から16年。経営者の「最初の相談相手」でありたい。" },
  { initial: "SU", name: "海野 さくら", role: "税理士", tags: ["創業支援", "融資"], text: "設立1年目の会社を中心に、創業融資の計画づくりを担当。" },
  { initial: "KM", name: "森下 健", role: "税理士", tags: ["法人顧問", "決算"], text: "月次の数字から、次の一手を一緒に考えるのが得意。" },
  { initial: "HH", name: "星川 遥", role: "クラウド会計担当", tags: ["DX", "給与計算"], text: "経理の自動化の設定から、社内への定着までサポート。" },
];

const rows: [string, string][] = [
  ["名称", office.name],
  ["代表", `税理士 ${office.representative}`],
  ["設立", office.founded],
  ["メンバー", office.staff],
  ["所在地", office.address],
  ["TEL", office.tel],
  ["営業時間", office.hours],
];

export default function About() {
  return (
    <>
      <PageHero
        kicker="Team"
        title="数字に強い仲間が、"
        grad="あなたのチームに。"
        crumb="Team"
        lead="税理士3名を含む12名のチームで、創業期から成長期まで伴走します。オンラインで、全国どこからでも。"
      />

      <section className={s.section}>
        <div className={s.why}>
          <Reveal variant="zoom" className={s.whyArt}>
            <div className={s.ring} aria-hidden="true" />
            <Illust src="accounting/team" alt="ソラノ会計事務所のチーム" className={s.whyImg} />
          </Reveal>
          <div>
            <Reveal variant="up">
              <p className={s.kicker}>/ Mission</p>
              <h2 className={s.h2}>
                経営者が<span className={s.gradText}>本業に集中できる</span>世界へ。
              </h2>
              <p className={s.missionText}>
                会計や税金は、事業を前に進めるための「道具」です。わかりにくい手続きを肩代わりし、数字を経営の判断に使える形でお届けする。それが私たちの仕事だと考えています。
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={s.stats}>
        {stats.map((v, i) => (
          <Reveal key={v.label} variant="zoom" delay={i * 100}>
            <Tilt className={`${s.glass} ${s.stat}`} max={14}>
              <p className={s.statNum}>
                <CountUp to={v.value} />
                <small>{v.unit}</small>
              </p>
              <p className={s.statLabel}>{v.label}</p>
            </Tilt>
          </Reveal>
        ))}
      </section>

      <section className={s.section}>
        <SecHead kicker="Members">
          チームの<span className={s.gradText}>メンバー</span>
        </SecHead>
        <div className={s.teamGrid}>
          {team.map((m, i) => (
            <Reveal key={m.name} variant="up" delay={i * 110}>
              <div className={s.member}>
                <div className={s.memberInner}>
                  <div className={`${s.glass} ${s.memberFront}`}>
                    <span className={s.avatar} aria-hidden="true">{m.initial}</span>
                    <p className={s.memberRole}>{m.role}</p>
                    <h3>{m.name}</h3>
                    <ul className={s.chips}>
                      {m.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <div className={s.memberBack}>
                    <p>{m.text}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className={s.caution}>※ メンバーはデモ用の架空の人物です。カードにカーソルを合わせると、ひとことが表示されます。</p>
      </section>

      <section className={s.section}>
        <SecHead kicker="Values">
          大切にしている<span className={s.gradText}>3つのこと</span>
        </SecHead>
        <div className={s.whyList3}>
          {strengths.map((v, i) => (
            <Reveal key={v.title} variant="up" delay={i * 120}>
              <div className={`${s.glass} ${s.whyItem}`}>
                <span className={s.whyNo}>0{i + 1}</span>
                <div>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <div className={s.officeGrid}>
          <div>
            <SecHead kicker="Office">事務所の概要</SecHead>
            <Reveal variant="up">
              <dl className={`${s.glass} ${s.dl}`}>
                {rows.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
          <div>
            <SecHead kicker="News">お知らせ</SecHead>
            <ul className={s.news}>
              {news.map((v) => (
                <li key={v.title} className={s.glass}>
                  <time>{v.date}</time>
                  <span className={s.newsLabel}>{v.label}</span>
                  <span className={s.newsTitle}>{v.title}</span>
                  <span className={s.arrow} aria-hidden="true">→</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
