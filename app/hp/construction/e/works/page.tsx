import type { Metadata } from "next";
import s from "../e.module.css";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import Shell, { H2, SubHero } from "../Shell";
import WorksFilter from "../WorksFilter";
import { stats, works } from "../../_shared/data";

export const metadata: Metadata = { title: "施工実績 | E案 Night Kinetic | 株式会社テラス建設（デモ）" };

// 実績ごとの補足（架空）
const extra = [
  { place: "東京都サンプル区", term: "18か月", note: "地上9階建て。テナントの入居に合わせ、工区を分けて段階的に引き渡しました。" },
  { place: "デモ市", term: "10か月", note: "通行止めをせず片側交互通行で施工。ICT建機で舗装の精度を高めました。" },
  { place: "東京都サンプル区", term: "5か月", note: "構造見学会を2回開催。断熱と耐震の仕様をご家族と一緒に確かめました。" },
  { place: "デモ市", term: "4か月", note: "住民の皆さまが暮らしながらの工事。騒音の出る作業は時間を決めて行いました。" },
  { place: "見本台", term: "7か月", note: "地域材を使った木造平屋。子どもの目線の高さに合わせた窓を設けました。" },
  { place: "例示川町", term: "9か月", note: "稼働中の倉庫に隣接した増築。物流を止めない動線計画で進めました。" },
];

export default function EWorks() {
  const list = works.map((w, i) => ({ ...w, ...extra[i % extra.length] }));
  return (
    <Shell current="works" introWord="WORKS">
      <SubHero en="OUR WORKS" ja="施工実績" crumb="WORKS" lead="まちに残る建物と、毎日使われるインフラ。これまでに手がけた工事の一部をご紹介します。" />

      <section className={s.stats}>
        {stats.slice(0, 2).map((v, i) => (
          <Reveal key={v.label} delay={i * 120} variant="zoom" className={s.statCell}>
            <p className={s.statValue}>
              <CountUp to={v.value} duration={1800} />
              <small>{v.unit}</small>
            </p>
            <p className={s.statLabel}>{v.label}</p>
          </Reveal>
        ))}
        <Reveal delay={240} variant="zoom" className={s.statCell}>
          <p className={s.statValue}>
            <CountUp to={4} duration={1200} />
            <small>分野</small>
          </p>
          <p className={s.statLabel}>建築・土木・住宅・リフォーム</p>
        </Reveal>
        <Reveal delay={360} variant="zoom" className={s.statCell}>
          <p className={s.statValue}>
            <CountUp to={98} duration={1800} />
            <small>%</small>
          </p>
          <p className={s.statLabel}>工期内の引き渡し（直近5年・架空）</p>
        </Reveal>
      </section>

      <section className={s.section}>
        <H2 en="PROJECTS" ja="実績一覧" />
        <WorksFilter works={list} />
      </section>
    </Shell>
  );
}
