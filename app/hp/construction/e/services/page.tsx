import type { Metadata } from "next";
import Link from "next/link";
import s from "../e.module.css";
import Reveal from "../../../_shared/Reveal";
import Illust from "../../../_shared/Illust";
import Spotlight from "../Spotlight";
import Shell, { H2, SubHero } from "../Shell";
import { base } from "../nav";
import { flow, services } from "../../_shared/data";

export const metadata: Metadata = { title: "事業内容 | E案 Night Kinetic | 株式会社テラス建設（デモ）" };

// 事業ごとの主な工事と特徴（架空）
const details: Record<string, { items: string[]; points: { k: string; v: string }[] }> = {
  "01": {
    items: ["事務所ビル", "店舗・商業施設", "集合住宅", "工場・物流倉庫", "保育園・福祉施設"],
    points: [{ k: "対応規模", v: "延床 300〜10,000㎡" }, { k: "構造", v: "RC・S・木造" }, { k: "担当", v: "1級施工管理技士が常駐" }],
  },
  "02": {
    items: ["道路改良・舗装", "上下水道", "宅地造成", "護岸・河川", "災害復旧"],
    points: [{ k: "発注者", v: "市・都の公共工事／民間" }, { k: "技術", v: "ICT建機・ドローン測量" }, { k: "協定", v: "デモ市と災害協定を締結" }],
  },
  "03": {
    items: ["注文住宅", "二世帯住宅", "木造店舗", "構造見学会", "長期優良住宅"],
    points: [{ k: "対応規模", v: "木造2〜3階建て" }, { k: "保証", v: "引き渡し後10年の定期点検" }, { k: "見学", v: "構造見学会を毎月開催" }],
  },
  "04": {
    items: ["水回り・内装", "外壁・屋根塗装", "耐震補強", "オフィス改修", "マンション共用部"],
    points: [{ k: "対応規模", v: "10万円の小工事から" }, { k: "工事中", v: "住みながら・営業しながら" }, { k: "診断", v: "耐震診断を無料で実施" }],
  },
};

const tech = [
  { en: "ICT", ja: "ICT建機", text: "3次元の設計データで動く建機で、仕上がりの精度と速さを両立します。" },
  { en: "DRONE", ja: "ドローン測量", text: "広い現場を空から測り、土量と出来形を短時間で確かめます。" },
  { en: "BIM", ja: "BIM・3D図面", text: "着工前に建物を3Dで確かめ、納まりを一緒に検討します。" },
  { en: "SAFETY", ja: "安全管理", text: "毎朝のKY活動と月1回の安全パトロールで事故ゼロを続けます。" },
];

export default function EServices() {
  return (
    <Shell current="services" introWord="SERVICE">
      <SubHero en="OUR SERVICE" ja="事業内容" crumb="SERVICE" lead="建築・土木・住宅・リフォーム。4つの事業を、ひとつの施工管理のチームでつなぎます。" />

      {/* 事業の一覧（目次） */}
      <section className={s.section}>
        <div className={s.toc}>
          {services.map((v, i) => (
            <Reveal key={v.no} delay={i * 80} variant="up">
              <a href={`#svc${v.no}`} className={s.tocItem} data-cursor>
                <span className={s.tocNo}>{v.no}</span>
                <span className={s.tocEn}>{v.en}</span>
                <span className={s.tocJa}>{v.title}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 事業ごとの詳細：番号が左に貼りつき、右の内容がスクロールで流れる */}
      {services.map((v, i) => {
        const d = details[v.no];
        return (
          <section key={v.no} id={`svc${v.no}`} className={`${s.svcDetail} ${i % 2 ? s.svcDetailAlt : ""}`}>
            <div className={s.svcDetailInner}>
              <div className={s.svcSticky}>
                <p className={s.svcBigNo}>{v.no}</p>
                <p className={s.svcBigEn}>{v.en}</p>
              </div>
              <div>
                <Reveal variant="clip">
                  <Illust src={`construction/${v.img}`} alt={`${v.title}のイメージ（仮のイラスト）`} className={s.svcDetailPhoto} />
                </Reveal>
                <Reveal variant="up">
                  <h2 className={s.svcDetailTitle}>{v.title}</h2>
                  <p className={s.svcDetailText}>{v.text}</p>
                </Reveal>
                <Reveal variant="up" delay={120}>
                  <ul className={s.tags}>
                    {d.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </Reveal>
                <dl className={s.points}>
                  {d.points.map((pt, k) => (
                    <Reveal key={pt.k} delay={k * 100} variant="left">
                      <div>
                        <dt>{pt.k}</dt>
                        <dd>{pt.v}</dd>
                      </div>
                    </Reveal>
                  ))}
                </dl>
              </div>
            </div>
          </section>
        );
      })}

      {/* 技術 */}
      <section className={s.section}>
        <H2 en="TECHNOLOGY" ja="現場を支える技術と安全" />
        <div className={s.techGrid}>
          {tech.map((t, i) => (
            <Reveal key={t.en} delay={i * 110} variant="up">
              <Spotlight className={s.tech}>
                <p className={s.techEn}>{t.en}</p>
                <h3>{t.ja}</h3>
                <p>{t.text}</p>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 流れ */}
      <section className={s.flowSec}>
        <div className={s.section}>
          <H2 en="FLOW" ja="ご相談から引き渡しまで" />
          <ol className={s.flow}>
            {flow.map((f, i) => (
              <li key={f.step}>
                <Reveal delay={i * 100} variant="up" className={s.flowItem}>
                  <span className={s.flowNo}>{f.step}</span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <p className={s.moreRow}>
            <Link href={`${base}works/`} className={`${s.more} ${s.moreDark}`} data-cursor>
              <span>SEE OUR WORKS</span>
              <i aria-hidden="true">→</i>
            </Link>
          </p>
        </div>
      </section>
    </Shell>
  );
}
