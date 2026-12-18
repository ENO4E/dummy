import type { Metadata } from "next";
import s from "../b.module.css";
import Shell, { Head, SubHero } from "../Shell";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import Illust from "../../../_shared/Illust";
import { stats, works } from "../../_shared/data";

export const metadata: Metadata = { title: "施工実績 | B案 Architect | 株式会社テラス建設（デモ）" };

// 断面図（線画）
const section = [
  "M10 230 H390",
  "M60 230 V70 H340 V230",
  "M60 110 H340 M60 150 H340 M60 190 H340",
  "M40 70 H360",
  "M180 70 V40 H240 V70",
  "M100 230 V250 M300 230 V250 M100 250 H300",
  "M370 70 V230 M364 70 H376 M364 230 H376",
];

// 実績ごとの仕様（架空）
const specs = [
  { area: "延床 4,820㎡", structure: "S造 地上8階", term: "工期 16か月" },
  { area: "延長 1.2km", structure: "道路改良・舗装", term: "工期 10か月" },
  { area: "延床 126㎡", structure: "木造 2階", term: "工期 5か月" },
  { area: "共用部 一式", structure: "RC造 11階（改修）", term: "工期 4か月" },
  { area: "延床 680㎡", structure: "木造 平屋", term: "工期 8か月" },
  { area: "増築 1,950㎡", structure: "S造 2階", term: "工期 7か月" },
];

const cats = ["建築", "土木", "住宅", "リフォーム"].map((c) => ({ c, n: works.filter((w) => w.cat === c).length }));

const voices = [
  { text: "設計の段階から現場の方が同席してくれたので、図面の意図がそのまま形になりました。", who: "オフィスビル オーナー様（架空）" },
  { text: "住みながらの工事でしたが、毎日の片付けと説明が丁寧で、不安なく過ごせました。", who: "マンション管理組合様（架空）" },
];

export default function BWorks() {
  const [first, ...rest] = works;
  return (
    <Shell current="works">
      <SubHero no="02" en="Works" title="施工実績" crumb="Works" lead="建築・土木・住宅・改修。これまでに手がけた仕事の一部を、図面の言葉でご紹介します。" lines={section} />

      <section className={s.section}>
        <Head no="01" en="Featured" title="最新の竣工" />
        <div className={s.feature}>
          <Reveal variant="clip" className={s.featureArt}>
            <Illust src={`construction/${first.img}`} alt={first.title} className={s.featurePhoto} />
          </Reveal>
          <Reveal variant="fade" delay={300}>
            <p className={s.svcNo}>{first.cat} / {first.year}</p>
            <h3 className={s.featureTitle}>{first.title}</h3>
            <p className={s.body}>
              低層部に店舗、上層に事務所を重ねた複合ビル。外装は日射を抑える縦のルーバーで構成し、施工中は周辺の歩行者動線を常に確保しました（架空の事例）。
            </p>
            <dl className={s.facts}>
              <div><dt>Scale</dt><dd>{specs[0].area}</dd></div>
              <div><dt>Structure</dt><dd>{specs[0].structure}</dd></div>
              <div><dt>Term</dt><dd>{specs[0].term}</dd></div>
            </dl>
          </Reveal>
        </div>
      </section>

      <section className={s.section}>
        <Head no="02" en="Index" title="実績一覧" />
        <ul className={s.index}>
          {works.map((w, i) => (
            <li key={w.title} className={s.indexRow}>
              <span className={s.indexNo}>{String(i + 1).padStart(2, "0")}</span>
              <span className={s.indexTitle}>{w.title}</span>
              <span className={s.indexMeta}>{w.cat}</span>
              <span className={s.indexMeta}>{specs[i].structure}</span>
              <span className={s.indexMeta}>{w.year}</span>
              <Illust src={`construction/${w.img}`} alt="" className={s.indexPeek} />
            </li>
          ))}
        </ul>
      </section>

      <section className={s.section}>
        <Head no="03" en="Gallery" title="ギャラリー" />
        <div className={s.wgrid}>
          {rest.map((w, i) => (
            <Reveal key={w.title} variant="fade" delay={(i % 3) * 150}>
              <figure className={s.wcard}>
                <Illust src={`construction/${w.img}`} alt={w.title} className={s.wcardPhoto} />
                <figcaption>
                  <span>{w.cat} / {w.year}</span>
                  <strong>{w.title}</strong>
                  <em>{specs[i + 1].area}　{specs[i + 1].term}</em>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.numbers}>
        {cats.map((v, i) => (
          <Reveal key={v.c} variant="fade" delay={i * 150} className={s.stat}>
            <p className={s.statNum}>
              <CountUp to={v.n} duration={1600} />
              <small>件</small>
            </p>
            <span className={s.statRule} aria-hidden="true" />
            <p className={s.statLabel}>{v.c}（掲載分）</p>
          </Reveal>
        ))}
      </section>
      <p className={s.numNote}>累計の施工実績は {stats[1].value.toLocaleString("ja-JP")}{stats[1].unit}。上記はこのページに掲載している事例の数です。</p>

      <section className={s.section}>
        <Head no="04" en="Voices" title="お客様の声" />
        <div className={s.voices}>
          {voices.map((v, i) => (
            <Reveal key={v.who} variant="fade" delay={i * 200}>
              <blockquote className={s.voice}>
                <p>{v.text}</p>
                <cite>— {v.who}</cite>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </section>
    </Shell>
  );
}
