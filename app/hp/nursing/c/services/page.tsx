import type { Metadata } from "next";
import Link from "next/link";
import s from "../c.module.css";
import u from "../sub.module.css";
import DummyPhoto, { type Tone } from "../../_shared/DummyPhoto";
import Reveal from "../../../_shared/Reveal";
import { Band, PageHero } from "../parts";
import { services, station } from "../../_shared/data";

export const metadata: Metadata = { title: "できること | C案 Cinematic" };

// 各サービスの詳しい内容（デモ用の架空の文言）
const details: { scene: string; catch: string; photo: string; tone: Tone; items: string[] }[] = [
  { scene: "SCENE 01 — 09:30", catch: "病院のケアを、\nそのまま家へ。", photo: "血圧を測る看護師", tone: "rose", items: ["点滴・注射の管理", "胃ろう・カテーテルの管理", "床ずれ（褥瘡）の予防と処置", "お薬の確認・整理", "在宅酸素・人工呼吸器の管理"] },
  { scene: "SCENE 02 — 11:00", catch: "もう一度、\n台所に立つために。", photo: "リビングでリハビリの様子", tone: "sand", items: ["歩く・立つ・座るの練習", "手すりや段差など住まいの助言", "飲み込み（嚥下）の練習", "近所への散歩・外出の練習"] },
  { scene: "SCENE 03 — 15:00", catch: "最期の時間を、\n住み慣れた部屋で。", photo: "ご家族と笑い合う時間", tone: "peach", items: ["痛みや苦しさをやわらげるケア", "ご家族の不安や疲れの相談", "24時間いつでも連絡できる体制", "主治医・ケアマネジャーとの連携"] },
  { scene: "SCENE 04 — 16:30", catch: "小さな手と、\n揺れるこころに。", photo: "お子さんの手を取る看護師", tone: "apricot", items: ["医療的ケア児の在宅ケア", "成長・発達や育児の相談", "こころの不調に寄り添う訪問", "学校や地域とのつなぎ"] },
];

// 1回の訪問（デモ用の例示）
const codes = [
  { time: "00:00", title: "到着・ごあいさつ", text: "表情や声の調子から、いつもと違うところがないかを感じ取ります。" },
  { time: "00:10", title: "体調の確認", text: "血圧・脈・体温・呼吸を測り、前回からの変化を確かめます。" },
  { time: "00:20", title: "ケア・リハビリ", text: "処置や清拭、体を動かす練習を、その方のペースで行います。" },
  { time: "00:50", title: "記録と共有", text: "その場で記録し、ご家族に今日の様子と注意点をお伝えします。" },
];

export default function DesignCServices() {
  return (
    <>
      <PageHero
        chapter="CHAPTER 01"
        crumb="できること"
        lines={["暮らしの場で、", "看護をする。"]}
        lead="病院で受けていたケアの多くは、ご自宅でも続けられます。看護師とリハビリ職が、主治医・ケアマネジャーと連携しながら、その人に合ったケアを組み立てます。"
        photo="窓辺で利用者さんと話す看護師（全画面写真）"
        code="09:30:00"
      />

      <Band words={services.map((v) => v.title).concat(["24時間365日", "医療保険・介護保険"])} />

      <section className={`${u.wrap} ${u.center}`}>
        <Reveal variant="fade"><p className={s.eyebrow}>FOUR SCENES</p></Reveal>
        <Reveal variant="up" delay={150} style={{ transitionDuration: "1.4s" }}>
          <h2 className={s.h2}>ある一日の、四つの場面から。</h2>
        </Reveal>
        <Reveal variant="fade" delay={450} style={{ transitionDuration: "1.6s" }}>
          <p className={u.lead}>訪問看護でできることを、ある一日の場面に重ねてご紹介します。処置の正確さと同じくらい、その人の暮らしのリズムを大切にしています。</p>
        </Reveal>
      </section>

      {services.map((v, i) => {
        const d = details[i];
        return (
          <section key={v.no} id={`care-${v.no}`} className={`${u.scene} ${i % 2 ? u.sceneRev : ""}`}>
            <div className={u.sceneArt}>
              <DummyPhoto label={d.photo} tone={d.tone} className={u.scenePhoto} />
            </div>
            <div className={u.sceneText}>
              <Reveal variant="fade"><p className={u.sceneLabel}>{d.scene}</p></Reveal>
              <Reveal variant="up" delay={150} style={{ transitionDuration: "1.4s" }}>
                <h2>{d.catch.split("\n").map((l) => <span key={l} style={{ display: "block" }}>{l}</span>)}</h2>
              </Reveal>
              <Reveal variant="fade" delay={400} style={{ transitionDuration: "1.4s" }}>
                <p><strong>{v.title}</strong>　{v.text}</p>
                <ul className={u.items}>
                  {d.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </Reveal>
            </div>
          </section>
        );
      })}

      <section className={u.wrap}>
        <Reveal variant="fade"><p className={s.eyebrow}>ONE VISIT</p></Reveal>
        <Reveal variant="up" delay={150}><h2 className={s.h2}>一回の訪問、六十分のこと。</h2></Reveal>
        <ol className={u.codes}>
          {codes.map((c, i) => (
            <li key={c.time}>
              <Reveal variant="up" delay={i * 180}>
                <time>{c.time}</time>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className={u.caption}>※ 60分の訪問の例です（デモ用の例示）</p>
      </section>

      <section className={u.light}>
        <div className={u.wrap}>
          <Reveal variant="fade"><p className={s.eyebrow} style={{ color: "#b4693a" }}>INSURANCE</p></Reveal>
          <Reveal variant="up" delay={150}><h2 className={s.h2}>使える保険のこと</h2></Reveal>
          <div className={u.compare}>
            <Reveal variant="up">
              <div className={u.compareCol}>
                <h3>医療保険</h3>
                <dl className={u.dl}>
                  <div><dt>対象</dt><dd>主治医が訪問看護を必要と認めた方。年齢を問いません</dd></div>
                  <div><dt>回数</dt><dd>原則として週3回まで。病状により毎日の訪問も可能です</dd></div>
                  <div><dt>窓口</dt><dd>主治医・病院の地域連携室、または当ステーション</dd></div>
                </dl>
              </div>
            </Reveal>
            <Reveal variant="up" delay={200}>
              <div className={u.compareCol}>
                <h3>介護保険</h3>
                <dl className={u.dl}>
                  <div><dt>対象</dt><dd>要支援・要介護の認定を受けている方</dd></div>
                  <div><dt>回数</dt><dd>ケアプランに沿って、必要な回数を組み立てます</dd></div>
                  <div><dt>窓口</dt><dd>担当のケアマネジャー、または当ステーション</dd></div>
                </dl>
              </div>
            </Reveal>
          </div>
          <p className={u.note}>※ どちらの保険が使えるかは、ご病状や認定の有無で変わります。</p>
        </div>
      </section>

      <section className={s.recruit}>
        <DummyPhoto label="夕暮れ、訪問カバンを手に歩く看護師（全幅写真）" tone="night" className={s.heroBg} />
        <div className={s.shade} aria-hidden="true" />
        <div className={s.recruitBody}>
          <Reveal variant="fade"><p className={s.eyebrow}>CONTACT</p></Reveal>
          <Reveal variant="up" delay={150} style={{ transitionDuration: "1.4s" }}>
            <h2 className={s.recruitTitle}>まずは、お話を<br />聞かせてください。</h2>
          </Reveal>
          <Reveal variant="up" delay={400}>
            <p>ご相談 <strong style={{ fontSize: "1.6rem", marginLeft: 8 }}>{station.tel}</strong><br />{station.hours}</p>
            <Link href="/hp/nursing/c/about/" className={s.btn}>ステーションを見る　→</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
