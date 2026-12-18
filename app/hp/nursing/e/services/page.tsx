import type { Metadata } from "next";
import s from "../e.module.css";
import u from "../sub.module.css";
import DummyPhoto from "../../_shared/DummyPhoto";
import Reveal from "../../../_shared/Reveal";
import { services } from "../../_shared/data";
import { Marquee, NextPage, PageHead, Rule } from "../parts";

export const metadata: Metadata = { title: "サービス | E案 Swiss Cool" };

// 各サービスの詳しい内容（デモ用の架空の文言）
const details = [
  { en: "Medical Care", photo: "血圧を測る看護師", items: ["点滴・注射の管理", "胃ろう・カテーテルの管理", "褥瘡（床ずれ）の処置", "服薬の確認・管理", "在宅酸素・人工呼吸器の管理"] },
  { en: "Rehabilitation", photo: "リビングでリハビリの様子", items: ["歩行・立ち上がりの練習", "住環境のアドバイス", "嚥下（飲み込み）の練習", "外出・通院の練習"] },
  { en: "End-of-Life Care", photo: "ご家族と笑い合う時間", items: ["痛みや苦しさの緩和", "ご家族の相談・グリーフケア", "24時間の連絡体制", "主治医・ケアマネジャーとの連携"] },
  { en: "Pediatric / Psychiatric", photo: "お子さんの手を取る看護師", items: ["医療的ケア児の在宅ケア", "成長・発達の相談", "服薬・生活リズムの支援", "就学・社会復帰の相談"] },
];

const insurance = [
  { k: "医療保険", who: "主治医が訪問看護が必要と認めた方（年齢を問わない）", note: "小児・難病・末期の方など" },
  { k: "介護保険", who: "要支援・要介護の認定を受けている方", note: "ケアプランに組み込んで利用" },
  { k: "自費", who: "保険の範囲を超える長時間の付き添いなど", note: "事前にお見積もり" },
];

export default function DesignEServices() {
  return (
    <>
      <PageHead no="01" en="SERVICES" jp="できること" lead="病院で受けていたケアの多くは、ご自宅でも続けられます。看護師・理学療法士・作業療法士が、主治医やケアマネジャーと連携し、その人の暮らしに合わせたケアを組み立てます。" />

      {services.map((v, i) => {
        const d = details[i];
        return (
          <section key={v.no} className={u.svc}>
            <div className={u.svcSide}>
              <div className={u.svcSticky}>
                <span className={u.svcNo}>{v.no}</span>
                <span className={`${s.mono} ${u.lab}`}>{d.en}</span>
              </div>
            </div>
            <div className={u.svcBody}>
              <Reveal variant="left"><h2 className={u.svcTitle}>{v.title}</h2></Reveal>
              <Rule />
              <div className={u.svcGrid}>
                <div>
                  <Reveal variant="up" delay={100}><p className={u.svcText}>{v.text}</p></Reveal>
                  <ul className={u.svcList}>
                    {d.items.map((it, j) => (
                      <li key={it}>
                        <Reveal variant="up" delay={150 + j * 70}>
                          <span className={u.svcItem}><b>{String(j + 1).padStart(2, "0")}</b>{it}</span>
                        </Reveal>
                      </li>
                    ))}
                  </ul>
                </div>
                <Reveal variant="clip" delay={200} className={u.svcPhotoWrap}>
                  <DummyPhoto label={d.photo} tone="mono" cool className={u.svcPhoto} />
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      <Marquee words={["MEDICAL INSURANCE", "医療保険", "LONG-TERM CARE INSURANCE", "介護保険", "CARE PLAN", "ケアプラン"]} />

      <section className={s.section}>
        <div className={s.secHead}>
          <span className={s.secNo}>05</span>
          <Reveal variant="left"><h2>ご利用できる保険<small>Insurance</small></h2></Reveal>
        </div>
        <Rule />
        <div className={u.table}>
          {insurance.map((r, i) => (
            <Reveal key={r.k} variant="up" delay={i * 100}>
              <div className={u.tableRow}>
                <span className={u.tableKey}>{r.k}</span>
                <span>{r.who}</span>
                <span className={`${s.mono} ${u.lab}`}>{r.note}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <p className={u.note}>※ 費用はご利用の保険と負担割合によって異なります（デモ用の説明）。</p>
      </section>

      <NextPage href="/hp/nursing/e/about/" en="ABOUT" jp="ステーション案内へ" />
    </>
  );
}
