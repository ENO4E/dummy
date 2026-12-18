import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import s from "../e.module.css";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import Illust from "../../../_shared/Illust";
import InView from "../InView";
import Magnetic from "../Magnetic";
import Spotlight from "../Spotlight";
import Shell, { H2, SubHero } from "../Shell";
import { base } from "../nav";
import { strengths } from "../../_shared/data";

export const metadata: Metadata = { title: "技術・DX | E案 Night Kinetic | 株式会社テラス建設（デモ）" };

// 技術の紹介と効果（すべてデモ用の架空の数値）
const techs = [
  { no: "01", en: "ICT MACHINE", ja: "ICT建機", img: "civil", value: 40, unit: "%", label: "丁張り作業の削減", text: "3次元の設計データをもとに、建機の刃先を自動で制御。熟練の勘に頼っていた仕上げを、誰でも同じ精度で再現できます。" },
  { no: "02", en: "DRONE SURVEY", ja: "ドローン測量", img: "blueprint", value: 70, unit: "%", label: "測量時間の短縮", text: "広い造成地や河川を空から撮影し、点群データで地形を再現。土量の算出と出来形の確認を短時間で行います。" },
  { no: "03", en: "BIM / 3D", ja: "BIM・3D図面", img: "frame", value: 120, unit: "件", label: "3Dで検討した建物", text: "着工前に建物を3Dで組み立て、構造・設備・内装の納まりを確認。お客さまとも画面を見ながら打ち合わせます。" },
  { no: "04", en: "SITE CLOUD", ja: "現場のクラウド化", img: "team", value: 100, unit: "%", label: "全現場で写真・書類を共有", text: "工事写真・図面・日報をクラウドで共有。事務所と現場、協力会社が同じ最新の情報を見て動きます。" },
];

const layers = [
  { en: "EXTERIOR", ja: "外装" },
  { en: "INTERIOR", ja: "内装" },
  { en: "MEP", ja: "設備（配管・電気）" },
  { en: "STRUCTURE", ja: "構造（柱・梁）" },
];

const compare = [
  { label: "造成の測量（1ha あたり）", before: 100, after: 30 },
  { label: "法面の仕上げ作業", before: 100, after: 55 },
  { label: "図面の手戻り", before: 100, after: 35 },
  { label: "書類の作成時間", before: 100, after: 60 },
];

const roadmap = [
  { year: "2018", text: "工事写真のクラウド共有を開始" },
  { year: "2020", text: "ドローン測量を土木の全現場に導入" },
  { year: "2022", text: "ICT建機を自社で保有。ICT施工を本格化" },
  { year: "2024", text: "建築の全物件でBIMによる事前検討を標準に" },
  { year: "2026", text: "現場カメラと重機の接近センサーを全現場に" },
];

export default function ETechnology() {
  return (
    <Shell current="technology" introWord="TECH">
      <SubHero en="DIGITAL SITE" ja="技術・DX" crumb="TECHNOLOGY" lead="ICT建機、ドローン、BIM。新しい技術を、安全と品質と、働く人のために使っています。" />

      {/* 3Dスキャン：ワイヤーフレームの建物が描かれ、レーザーが走査する */}
      <section className={s.section}>
        <div className={s.scan}>
          <InView className={s.scanStage}>
            <svg viewBox="0 0 400 320" className={s.scanSvg} aria-hidden="true">
              <g className={s.scanGround}>
                <path d="M20 270 L200 310 L380 270 L200 230 Z" />
                <path d="M65 260 L245 300 M110 250 L290 290 M155 240 L335 280 M200 230 L380 270 M65 280 L245 240 M110 290 L290 250 M155 300 L335 260" />
              </g>
              <g className={s.scanWire}>
                <path d="M110 250 L200 270 L290 250 L290 90 L200 70 L110 90 Z" style={{ "--len": 900 } as CSSProperties} />
                <path d="M200 270 L200 110 M110 90 L200 110 L290 90" style={{ "--len": 400 } as CSSProperties} />
                <path d="M110 130 L200 150 L290 130 M110 170 L200 190 L290 170 M110 210 L200 230 L290 210" style={{ "--len": 600 } as CSSProperties} />
                <path d="M140 96 L140 257 M170 103 L170 263 M230 103 L230 263 M260 96 L260 257" style={{ "--len": 700 } as CSSProperties} />
                <path d="M200 70 L200 40 M180 50 L220 50" style={{ "--len": 80 } as CSSProperties} />
              </g>
              <g className={s.scanDots}>
                {Array.from({ length: 28 }, (_, i) => (
                  <circle key={i} cx={115 + ((i * 37) % 170)} cy={95 + ((i * 53) % 160)} r="1.8" style={{ animationDelay: `${(i % 7) * 0.35}s` }} />
                ))}
              </g>
            </svg>
            <span className={s.scanLine} aria-hidden="true" />
            <p className={s.scanHud} aria-hidden="true">
              <span>POINT CLOUD</span>
              <span>SCANNING…</span>
            </p>
          </InView>
          <div>
            <H2 en="3D DATA" ja="すべての現場を3Dで" />
            <Reveal variant="up">
              <p className={s.svcDetailText}>
                ドローンやレーザースキャナーで現場をまるごと3Dデータにし、設計の3Dモデルと重ねて確かめます。図面だけでは気づきにくい高さのずれや、配管のぶつかりを、着工前に見つけて直します。
              </p>
              <p className={s.svcDetailText}>{strengths[2].text}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 技術ごとの紹介 */}
      <section className={s.flowSec}>
        <div className={s.section}>
          <H2 en="TECHNOLOGY" ja="現場で使っている技術" />
          <div className={s.techRows}>
            {techs.map((t, i) => (
              <Reveal key={t.no} delay={i * 80} variant="up">
                <article className={s.techRow} data-cursor>
                  <span className={s.techRowNo}>{t.no}</span>
                  <div>
                    <p className={s.techRowEn}>{t.en}</p>
                    <h3>{t.ja}</h3>
                    <p>{t.text}</p>
                  </div>
                  <div className={s.techRowNum}>
                    <p>
                      <CountUp to={t.value} duration={1600} />
                      <small>{t.unit}</small>
                    </p>
                    <span>{t.label}</span>
                  </div>
                  <Illust src={`construction/${t.img}`} alt={`${t.ja}のイメージ（仮のイラスト）`} className={s.techRowPhoto} />
                </article>
              </Reveal>
            ))}
          </div>
          <p className={s.noteDark}>※数値はデモ用の架空のものです。</p>
        </div>
      </section>

      {/* BIM：レイヤーが分解する */}
      <section className={s.section}>
        <div className={s.bim}>
          <div>
            <H2 en="BIM" ja="建物を、着工前に組み立てる" />
            <Reveal variant="up">
              <p className={s.svcDetailText}>
                構造・設備・内装・外装を別々のレイヤーとして3Dで組み立て、重ねて確かめます。カーソルを乗せると（スマホでは画面に入ると）建物がレイヤーごとに分かれます。
              </p>
            </Reveal>
          </div>
          <InView className={s.bimStage}>
            <div className={s.bimStack} data-cursor>
              {layers.map((l, i) => (
                <div key={l.en} className={s.bimLayer} style={{ "--k": i } as CSSProperties}>
                  <span>
                    {l.en}
                    <small>{l.ja}</small>
                  </span>
                </div>
              ))}
            </div>
          </InView>
        </div>
      </section>

      {/* 従来との比較：バーが縮む */}
      <section className={s.section}>
        <H2 en="BEFORE / AFTER" ja="従来の方法との比較" />
        <InView className={s.compare}>
          {compare.map((c, i) => (
            <div key={c.label} className={s.compareRow} style={{ "--d": `${0.2 + i * 0.15}s` } as CSSProperties}>
              <p className={s.compareLabel}>{c.label}</p>
              <div className={s.compareBars}>
                <span className={s.compareBefore} style={{ "--w": c.before / 100 } as CSSProperties}>従来 100</span>
                <span className={s.compareAfter} style={{ "--w": c.after / 100 } as CSSProperties}>ICT {c.after}</span>
              </div>
            </div>
          ))}
        </InView>
        <p className={s.note}>※従来の方法を100とした場合の、作業時間の目安（デモ用の架空の値）。</p>
      </section>

      {/* 導入の歩み */}
      <section className={s.section}>
        <H2 en="ROADMAP" ja="技術導入の歩み" />
        <InView className={s.roadmap}>
          <ol>
            {roadmap.map((r, i) => (
              <li key={r.year} style={{ "--d": `${0.3 + i * 0.2}s` } as CSSProperties}>
                <Spotlight className={s.roadmapCard}>
                  <span className={s.roadmapYear}>{r.year}</span>
                  <p>{r.text}</p>
                </Spotlight>
              </li>
            ))}
          </ol>
        </InView>
        <p className={s.moreRow}>
          <Magnetic className={s.mag}>
            <Link href={`${base}works/`} className={s.more} data-cursor>
              <span>SEE OUR WORKS</span>
              <i aria-hidden="true">→</i>
            </Link>
          </Magnetic>
        </p>
      </section>
    </Shell>
  );
}
