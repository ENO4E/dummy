import type { CSSProperties } from "react";
import type { Metadata } from "next";
import s from "../d.module.css";
import Shell, { SubHero } from "../Shell";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import Illust from "../../../_shared/Illust";
import InView from "../InView";
import Tilt from "../Tilt";
import { DemoNote } from "../parts";
import { stats, works } from "../../_shared/data";

export const metadata: Metadata = { title: "施工実績 | D案 Civil Blue | 株式会社テラス建設（デモ）" };

// 実績ごとの補足（すべて架空）
const extra = [
  { place: "東京都サンプル区", term: "18か月", scale: "S造 地上9階・延床 8,200㎡", note: "テナントの入居に合わせて工区を分け、段階的に引き渡しました。" },
  { place: "デモ市", term: "10か月", scale: "延長 1.2km・幅員 12m", note: "片側交互通行で通行止めをせずに施工。ICT建機で舗装の精度を高めました。" },
  { place: "東京都サンプル区", term: "5か月", scale: "木造2階・延床 118㎡", note: "構造見学会を2回開き、断熱と耐震の仕様をご家族と確かめました。" },
  { place: "デモ市", term: "4か月", scale: "RC造 11階・62戸", note: "住民の皆さまが暮らしながらの工事。音の出る作業は時間を決めて行いました。" },
  { place: "見本台", term: "7か月", scale: "木造平屋・延床 640㎡", note: "地域材を使った園舎。子どもの目線に合わせた低い窓を設けました。" },
  { place: "例示川町", term: "9か月", scale: "S造 2階・増築 3,100㎡", note: "稼働中の倉庫に隣接した増築。物流を止めない動線計画で進めました。" },
];

const list = works.map((w, i) => ({ ...w, ...extra[i] }));
const featured = list[0];

const figures = [
  { value: stats[1].value, unit: "件", label: "これまでの施工実績" },
  { value: 312, unit: "件", label: "うち公共工事（架空）" },
  { value: 98, unit: "%", label: "工期内の引き渡し（直近5年・架空）" },
  { value: 64, unit: "%", label: "リピート・ご紹介のお客さま（架空）" },
];

// 代表事例の工程（月）。start と len は全18か月中の位置
const gantt = [
  { name: "準備・仮設", start: 0, len: 2 },
  { name: "山留・杭・土工事", start: 1, len: 3 },
  { name: "基礎・地下躯体", start: 3, len: 3 },
  { name: "鉄骨建方", start: 5, len: 4 },
  { name: "床・外装", start: 7, len: 5 },
  { name: "設備・内装", start: 9, len: 7 },
  { name: "外構・検査", start: 15, len: 3 },
];

const voices = [
  { who: "オフィスビルの発注者さま", text: "テナントの入居日から逆算した工程を最初に出してもらえたので、社内の調整がとても楽でした。" },
  { who: "注文住宅のお施主さま", text: "構造見学会で、壁の中の金物まで見せてもらえて安心しました。引き渡し後の点検にも毎回来てくれます。" },
  { who: "マンション管理組合さま", text: "毎週の工事予定を掲示板とメールで知らせてくれて、住みながらでも困ることはありませんでした。" },
];

export default function DWorks() {
  const cats = Array.from(new Set(list.map((w) => w.cat)));
  return (
    <Shell current="works">
      <SubHero en="WORKS" title="施工実績" crumb="施工実績" lead="道路やオフィスビルから、木造の住宅・保育園まで。これまでに手がけた工事の一部をご紹介します。" />

      {/* 数字 */}
      <section className={s.numbers}>
        <div className={s.numbersInner}>
          <Reveal>
            <p className={`${s.eyebrow} ${s.eyebrowLight}`}>RECORD</p>
            <h2 className={`${s.h2} ${s.h2Light}`}>数字で見る実績</h2>
          </Reveal>
          <div className={s.statGrid}>
            {figures.map((v, i) => (
              <Reveal key={v.label} delay={i * 120} variant="up">
                <div className={s.stat}>
                  <p className={s.statLabel}>{v.label}</p>
                  <p className={s.statValue}>
                    <CountUp to={v.value} duration={2000} />
                    <small>{v.unit}</small>
                  </p>
                  <span className={s.statBar} style={{ animationDelay: `${i * 0.3}s` }} aria-hidden="true" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 代表事例 */}
      <section className={s.section}>
        <Reveal>
          <p className={s.eyebrow}>FEATURED</p>
          <h2 className={s.h2}>代表的な事例</h2>
        </Reveal>
        <div className={s.feature}>
          <Reveal variant="clip" className={s.featureArt}>
            <Illust src={`construction/${featured.img}`} alt={`${featured.title}（仮のイラスト）`} className={s.featurePhoto} />
            <span className={s.featureYear}>{featured.year}</span>
          </Reveal>
          <Reveal variant="up" delay={150}>
            <p>
              <span className={s.tag}>{featured.cat}</span>
            </p>
            <h3 className={s.featureTitle}>{featured.title}</h3>
            <p className={s.detailText}>
              地上9階建ての複合オフィスビル。低層の店舗と上層のオフィスで入居時期が違うため、工区を分けて段階的に引き渡しました。BIMで設備の納まりを事前に確かめ、手戻りのない現場を目指しました。
            </p>
            <dl className={s.detailMeta}>
              <div><dt>所在地</dt><dd>{featured.place}</dd></div>
              <div><dt>規模</dt><dd>{featured.scale}</dd></div>
              <div><dt>工期</dt><dd>{featured.term}</dd></div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* 工程表：バーが順に伸びる */}
      <section className={s.flowSec}>
        <div className={s.flowInner}>
          <Reveal>
            <p className={s.eyebrow}>SCHEDULE</p>
            <h2 className={s.h2}>18か月の工程</h2>
          </Reveal>
          <InView className={s.gantt}>
            <div className={s.ganttHead} aria-hidden="true">
              {Array.from({ length: 18 }, (_, m) => (
                <span key={m}>{m + 1}</span>
              ))}
            </div>
            {gantt.map((g, i) => (
              <div key={g.name} className={s.ganttRow}>
                <p className={s.ganttName}>{g.name}</p>
                <div className={s.ganttTrack}>
                  <span
                    className={s.ganttBar}
                    style={{ "--s": g.start, "--l": g.len, transitionDelay: `${0.2 + i * 0.15}s` } as CSSProperties}
                  >
                    {g.len}か月
                  </span>
                </div>
              </div>
            ))}
            <span className={s.ganttNow} aria-hidden="true" />
          </InView>
          <p className={s.ganttNote}>※工程はデモ用の例です。</p>
        </div>
      </section>

      {/* 実績一覧 */}
      <section className={s.section}>
        <Reveal>
          <p className={s.eyebrow}>PROJECTS</p>
          <h2 className={s.h2}>実績一覧</h2>
        </Reveal>
        <ul className={s.catChips}>
          {cats.map((c) => (
            <li key={c}>
              {c}
              <b>{list.filter((w) => w.cat === c).length}</b>
            </li>
          ))}
        </ul>
        <div className={s.workGrid}>
          {list.map((w, i) => (
            <Reveal key={w.title} delay={(i % 3) * 120} variant="zoom">
              <Tilt className={s.tilt}>
                <article className={s.work}>
                  <Illust src={`construction/${w.img}`} alt={`${w.title}（仮のイラスト）`} className={s.workPhoto} />
                  <div className={s.workBody}>
                    <p>
                      <span className={s.tag}>{w.cat}</span>
                      <span className={s.year}>{w.year}年竣工</span>
                    </p>
                    <h3>{w.title}</h3>
                    <dl className={s.workSpec}>
                      <div><dt>場所</dt><dd>{w.place}</dd></div>
                      <div><dt>規模</dt><dd>{w.scale}</dd></div>
                      <div><dt>工期</dt><dd>{w.term}</dd></div>
                    </dl>
                    <p className={s.workNote}>{w.note}</p>
                  </div>
                </article>
              </Tilt>
            </Reveal>
          ))}
        </div>
        <DemoNote>※掲載の実績・数値はすべてデモ用の架空のものです。</DemoNote>
      </section>

      {/* お客さまの声 */}
      <section className={s.area}>
        <div className={s.areaInner2}>
          <Reveal>
            <p className={s.eyebrow}>VOICE</p>
            <h2 className={s.h2}>お客さまの声</h2>
          </Reveal>
          <div className={s.voiceGrid}>
            {voices.map((v, i) => (
              <Reveal key={v.who} delay={i * 140} variant="up">
                <figure className={s.voice}>
                  <blockquote>{v.text}</blockquote>
                  <figcaption>{v.who}（架空）</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}
