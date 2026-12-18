import type { Metadata } from "next";
import s from "../c.module.css";
import Shell, { H2, Hill, SubHero } from "../Shell";
import Reveal from "../../../_shared/Reveal";
import Illust from "../../../_shared/Illust";
import { company, strengths } from "../../_shared/data";

export const metadata: Metadata = { title: "会社案内 | C案 Stone & Forest | 株式会社テラス建設（デモ）" };

// スタッフ（架空）
const staff = [
  { name: "見本 太郎", role: "代表", icon: "代", like: "休日は森歩き", text: "お客様と同じ目線で、長く住める家を考えます。" },
  { name: "例示 花子", role: "設計", icon: "設", like: "古い家の間取り集め", text: "光と風の通り道を、図面の上で探しています。" },
  { name: "仮名 一郎", role: "大工", icon: "工", like: "かんな削り", text: "見えなくなる部分ほど、丁寧に仕上げます。" },
  { name: "試験 さくら", role: "現場監督", icon: "監", like: "現場の写真記録", text: "毎日の進み具合を、写真でお届けします。" },
];

const history = [
  { year: "1978", text: "サンプル区で創業。小さな土木の会社から" },
  { year: "1991", text: "株式会社テラス建設に。建物の工事も始める" },
  { year: "2004", text: "住宅・木造の部門をつくり、自社の大工さんを育てる" },
  { year: "2015", text: "リフォームの部門をつくる" },
  { year: "2026", text: "創業48年。これまでの施工は1,260件に" },
];

export default function CCompany() {
  return (
    <Shell current="company">
      <SubHero
        en="ABOUT US"
        title="会社案内・スタッフ紹介"
        crumb="会社案内"
        lead="森の近く、まちの隣で48年。家づくりにかかわるスタッフと、会社のことをご紹介します。"
        img="team"
      />

      <section className={`${s.band} ${s.kinari}`}>
        <div className={s.inner}>
          <div className={s.message}>
            <Reveal variant="zoom" className={s.msgArtWrap}>
              <Illust src="construction/worker" alt="代表（仮のイラスト）" className={s.msgArt} />
            </Reveal>
            <div>
              <H2 en="MESSAGE" title={<>長く住むほど、<br />好きになる家を。</>} align="left" />
              <Reveal variant="up" delay={150}>
                <p className={s.svcRowText}>
                  家は建てて終わりではなく、住みはじめてからが本番です。10年、20年と暮らすうちに、木の色が深まり、家族の形も変わっていく。そのときどきに「テラス建設さん、ちょっと見てくれる？」と気軽に声をかけてもらえる、そんな近さの工務店でありたいと思っています。
                </p>
                <p className={s.signC}>代表　見本 太郎（架空）</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
      <Hill fill="#e5e9ec" top />

      <section className={s.section}>
        <H2 en="STAFF" title="家づくりの仲間たち" />
        <div className={s.staff}>
          {staff.map((p, i) => (
            <Reveal key={p.name} variant="up" delay={i * 120}>
              <div className={s.flip} tabIndex={0}>
                <div className={s.flipInner}>
                  <div className={s.flipFront}>
                    <span className={s.staffFace} aria-hidden="true">{p.icon}</span>
                    <p className={s.staffRole}>{p.role}</p>
                    <h3>{p.name}<small>（架空）</small></h3>
                    <p className={s.staffHint}>マウスを乗せてね</p>
                  </div>
                  <div className={s.flipBack}>
                    <p className={s.staffLike}>すきなこと：{p.like}</p>
                    <p>{p.text}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <H2 en="OUR PROMISE" title="3つのお約束" />
        <div className={s.kodawari}>
          {strengths.map((v, i) => (
            <Reveal key={v.title} variant="up" delay={i * 150}>
              <div className={s.kCard}>
                <span className={s.kIcon} aria-hidden="true">{["匠", "地", "安"][i]}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <div className={s.newsBoard}>
          <h2 className={s.newsTitle}>会社のこと</h2>
          <dl className={s.outline}>
            <div><dt>会社名</dt><dd>{company.name}</dd></div>
            <div><dt>所在地</dt><dd>{company.address}</dd></div>
            <div><dt>電話</dt><dd>{company.tel}</dd></div>
            <div><dt>営業時間</dt><dd>{company.hours}</dd></div>
            <div><dt>創業</dt><dd>{company.founded}</dd></div>
            <div><dt>スタッフ</dt><dd>{company.staff}</dd></div>
            <div><dt>許可</dt><dd>{company.license}</dd></div>
          </dl>
        </div>
      </section>

      <section className={s.section}>
        <H2 en="HISTORY" title="テラス建設のあゆみ" />
        <ol className={s.history}>
          {history.map((h, i) => (
            <li key={h.year}>
              <Reveal variant={i % 2 ? "right" : "left"}>
                <div className={s.historyCard}>
                  <span className={s.historyYear}>{h.year}</span>
                  <p>{h.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.section}>
        <H2 en="ACCESS" title="事務所へのアクセス" />
        <div className={s.access}>
          <Reveal variant="zoom" className={s.mapWrap}>
            <svg viewBox="0 0 600 380" className={s.map} role="img" aria-label="事務所周辺の略図（架空）">
              <rect width="600" height="380" rx="28" className={s.mapBg} />
              <path d="M0 130 C 200 110 400 150 600 120" className={s.mapRoad} />
              <path d="M360 0 C 340 140 380 240 350 380" className={s.mapRoad} />
              <path d="M0 320 C 160 280 320 360 600 300" className={s.mapRiver} />
              {[[80, 60], [150, 220], [470, 220], [520, 60], [240, 300]].map(([x, y], i) => (
                <g key={i} className={s.mapTree} style={{ animationDelay: `${i * -0.7}s` }}>
                  <circle cx={x} cy={y} r="18" />
                  <rect x={x - 3} y={y + 14} width="6" height="14" />
                </g>
              ))}
              <text x="110" y="105" className={s.mapText}>デモ駅</text>
              <g className={s.mapHome}>
                <path d="M270 200 L300 172 L330 200 V232 H270 Z" />
                <path d="M292 232 V214 H308 V232" />
              </g>
              <text x="300" y="258" className={s.mapText}>テラス建設</text>
            </svg>
          </Reveal>
          <Reveal variant="right" delay={150}>
            <ul className={s.eventInfo}>
              <li><span>住所</span>{company.address}</li>
              <li><span>電車</span>デモ駅から歩いて8分（架空）</li>
              <li><span>お車</span>事務所の前に3台とめられます</li>
              <li><span>受付</span>{company.hours}</li>
            </ul>
          </Reveal>
        </div>
      </section>
    </Shell>
  );
}
