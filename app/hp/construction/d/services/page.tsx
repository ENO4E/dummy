import type { Metadata } from "next";
import s from "../d.module.css";
import Shell, { SubHero } from "../Shell";
import Reveal from "../../../_shared/Reveal";
import Illust from "../../../_shared/Illust";
import Tilt from "../Tilt";
import { flow, services, works } from "../../_shared/data";

export const metadata: Metadata = { title: "事業内容 | D案 Civil Blue | 株式会社テラス建設（デモ）" };

// 事業ごとの主な工事（架空）
const details: Record<string, { items: string[]; scale: string }> = {
  "01": { items: ["事務所ビル・店舗", "集合住宅", "工場・倉庫", "保育園・福祉施設"], scale: "延床 300㎡〜10,000㎡程度" },
  "02": { items: ["道路改良・舗装", "上下水道", "宅地造成", "護岸・河川"], scale: "公共工事（市・都）／民間造成" },
  "03": { items: ["注文住宅", "木造店舗", "二世帯住宅", "構造見学会"], scale: "木造2〜3階建て" },
  "04": { items: ["水回り・内装", "外壁・屋根塗装", "耐震補強", "オフィス改修"], scale: "10万円の小工事から対応" },
};

const tech = [
  { en: "ICT", title: "ICT建機", text: "3次元の設計データで動く建機で、丁張りを減らし、仕上がりの精度を上げています。" },
  { en: "DRONE", title: "ドローン測量", text: "造成や河川の現場を空から測り、土量の算出と出来形の確認を短時間で行います。" },
  { en: "BIM", title: "BIM・3D図面", text: "着工前に建物を3Dで確かめ、納まりや動線の検討をお客さまと一緒に行います。" },
  { en: "SAFETY", title: "安全管理", text: "毎朝のKY活動、月1回の安全パトロール、全社員の安全教育を続けています。" },
];

export default function DServices() {
  return (
    <Shell current="services">
      <SubHero en="SERVICE" title="事業内容" crumb="事業内容" lead="建築・土木・住宅・リフォームの4つの事業で、まちのインフラと暮らしの場をつくり、守っています。" />

      <section className={s.section}>
        <div className={s.detailList}>
          {services.map((v, i) => {
            const d = details[v.no];
            const recent = works.filter((w) => w.img === v.img || (v.no === "01" && w.cat === "建築")).slice(0, 2);
            return (
              <article key={v.no} id={`svc${v.no}`} className={`${s.detail} ${i % 2 ? s.detailRev : ""}`}>
                <Reveal variant={i % 2 ? "right" : "left"} className={s.detailArt}>
                  <Illust src={`construction/${v.img}`} alt={`${v.title}のイメージ（仮のイラスト）`} className={s.detailPhoto} />
                  <span className={s.detailNo} aria-hidden="true">{v.no}</span>
                </Reveal>
                <Reveal variant="up" delay={150}>
                  <p className={s.eyebrow}>{v.en.toUpperCase()}</p>
                  <h2 className={s.detailTitle}>{v.title}</h2>
                  <p className={s.detailText}>{v.text}</p>
                  <ul className={s.chips}>
                    {d.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                  <dl className={s.detailMeta}>
                    <div><dt>対応規模</dt><dd>{d.scale}</dd></div>
                    {recent.length > 0 && (
                      <div><dt>最近の実績</dt><dd>{recent.map((w) => w.title).join("／")}</dd></div>
                    )}
                  </dl>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <section className={s.numbers}>
        <div className={s.numbersInner}>
          <Reveal>
            <p className={`${s.eyebrow} ${s.eyebrowLight}`}>TECHNOLOGY</p>
            <h2 className={`${s.h2} ${s.h2Light}`}>現場を支える技術と安全</h2>
          </Reveal>
          <div className={s.techGrid}>
            {tech.map((t, i) => (
              <Reveal key={t.en} delay={i * 120}>
                <Tilt className={s.tilt}>
                  <div className={s.tech}>
                    <p className={s.techEn}>{t.en}</p>
                    <h3>{t.title}</h3>
                    <p>{t.text}</p>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section}>
        <Reveal>
          <p className={s.eyebrow}>FLOW</p>
          <h2 className={s.h2}>ご相談から引き渡しまで</h2>
        </Reveal>
        <ol className={s.vflow}>
          {flow.map((f, i) => (
            <li key={f.step}>
              <Reveal variant="left" delay={i * 100}>
                <div className={s.vflowItem}>
                  <span className={s.vflowStep}>{f.step}</span>
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
    </Shell>
  );
}
