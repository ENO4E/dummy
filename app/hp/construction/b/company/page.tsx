import type { Metadata } from "next";
import type { CSSProperties } from "react";
import s from "../b.module.css";
import Shell, { Head, SubHero } from "../Shell";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import Illust from "../../../_shared/Illust";
import { company, strengths } from "../../_shared/data";

export const metadata: Metadata = { title: "会社案内 | B案 Architect | 株式会社テラス建設（デモ）" };

// 配置図（線画）
const site = [
  "M20 20 H380 V240 H20 Z",
  "M60 60 H240 V180 H60 Z",
  "M260 60 H340 V140 H260 Z",
  "M60 200 H340",
  "M300 200 V240",
  "M150 60 V180 M60 120 H240",
  "M360 40 L370 20 L380 40 M370 20 V60",
];

const history = [
  { year: "1978", text: "サンプル区で土木工事業として創業" },
  { year: "1991", text: "株式会社テラス建設に改組。建築工事に進出" },
  { year: "2004", text: "設計室と住宅・木造事業部を開設" },
  { year: "2015", text: "リフォーム事業部を開設" },
  { year: "2022", text: "ICT施工・ドローン測量を全現場に導入" },
  { year: "2026", text: "創業48年。施工実績 1,260件" },
];

const team = [
  { value: 9, label: "一級建築士", en: "Architects" },
  { value: 21, label: "1級施工管理技士", en: "Site Engineers" },
  { value: 86, label: "社員数", en: "Members" },
];

export default function BCompany() {
  return (
    <Shell current="company">
      <SubHero no="03" en="About" title="会社案内" crumb="About" lead="線を引く人と、建てる人が、同じ机にいる。テラス建設の考え方と、会社の情報をご紹介します。" lines={site} />

      <section className={s.section}>
        <div className={s.about}>
          <Reveal variant="clip" className={s.aboutImg}>
            <Illust src="construction/team" alt="設計と施工のチーム" className={s.aboutPhoto} />
          </Reveal>
          <div>
            <Reveal variant="fade"><p className={s.num}>01 / Message</p></Reveal>
            <Reveal variant="up"><h2 className={s.h2}>{company.catch}</h2></Reveal>
            <Reveal variant="up" delay={150}>
              <p className={s.body}>
                建物は、図面の上では一本の線から始まります。その線の意味を、現場の最後の一人まで伝えること。それが私たちの仕事だと考えています。完成後に見えなくなる部分まで記録に残し、何十年先の改修にも役立つかたちでお渡しします。
              </p>
              <p className={s.signB}>代表取締役　見本 太郎（架空）</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={s.section}>
        <Head no="02" en="Philosophy" title="大切にしていること" />
        <div className={s.phil}>
          {strengths.map((v, i) => (
            <Reveal key={v.title} variant="fade" delay={i * 200}>
              <div className={s.philItem}>
                <p className={s.philIdx}>{["i.", "ii.", "iii."][i]}</p>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.numbers}>
        {team.map((v, i) => (
          <Reveal key={v.label} variant="fade" delay={i * 150} className={s.stat}>
            <p className={s.statNum}>
              <CountUp to={v.value} duration={2400} />
              <small>名</small>
            </p>
            <span className={s.statRule} aria-hidden="true" />
            <p className={s.statLabel}>{v.label}<br /><i className={s.statEn}>{v.en}</i></p>
          </Reveal>
        ))}
        <Reveal variant="fade" delay={450} className={s.stat}>
          <p className={s.statNote}>One desk, one drawing.</p>
          <span className={s.statRule} aria-hidden="true" />
          <p className={s.statLabel}>設計と施工が同じフロアで働いています。</p>
        </Reveal>
      </section>

      <section className={s.section}>
        <Head no="03" en="Outline" title="会社概要" />
        <Reveal variant="fade">
          <dl className={`${s.facts} ${s.outline}`}>
            <div><dt>Name</dt><dd>{company.name}（{company.nameEn}）</dd></div>
            <div><dt>Address</dt><dd>{company.address}</dd></div>
            <div><dt>Tel</dt><dd>{company.tel}</dd></div>
            <div><dt>Hours</dt><dd>{company.hours}</dd></div>
            <div><dt>Founded</dt><dd>{company.founded}</dd></div>
            <div><dt>Staff</dt><dd>{company.staff}</dd></div>
            <div><dt>License</dt><dd>{company.license}</dd></div>
          </dl>
        </Reveal>
      </section>

      <section className={s.section}>
        <Head no="04" en="History" title="沿革" />
        <ol className={s.timeline}>
          {history.map((h, i) => (
            <li key={h.year} style={{ "--i": i } as CSSProperties}>
              <Reveal variant="fade" delay={i * 150}>
                <p className={s.tlYear}>{h.year}</p>
                <p className={s.tlText}>{h.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.section}>
        <Head no="05" en="Access" title="アクセス" />
        <div className={s.access}>
          <Reveal variant="fade" className={s.mapBox}>
            <svg viewBox="0 0 600 360" className={s.mapB} role="img" aria-label="事務所周辺の略図（架空）">
              <path d="M0 110 H600 M0 124 H600" pathLength={1} className={s.mapLine} />
              <path d="M360 0 V360 M374 0 V360" pathLength={1} className={s.mapLine} />
              <path d="M0 290 C 180 250 330 330 600 280" pathLength={1} className={s.mapLine} />
              <path d="M60 20 H200 V90 H60 Z M420 150 H560 V240 H420 Z M70 150 H200 V230 H70 Z" pathLength={1} className={s.mapLine} />
              <circle cx="290" cy="190" r="10" className={s.mapDot} />
              <circle cx="290" cy="190" r="10" className={s.mapPulse} />
              <text x="130" y="60" className={s.mapLabel}>Demo Sta.</text>
              <text x="290" y="222" className={s.mapLabel}>Terrace</text>
            </svg>
          </Reveal>
          <Reveal variant="fade" delay={200}>
            <dl className={s.facts}>
              <div><dt>Address</dt><dd>{company.address}</dd></div>
              <div><dt>Train</dt><dd>デモ駅から徒歩8分（架空）</dd></div>
              <div><dt>Car</dt><dd>来客用駐車場 3台</dd></div>
              <div><dt>Hours</dt><dd>{company.hours}</dd></div>
            </dl>
          </Reveal>
        </div>
      </section>
    </Shell>
  );
}
