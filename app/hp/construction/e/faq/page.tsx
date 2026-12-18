import type { Metadata } from "next";
import s from "../e.module.css";
import Reveal from "../../../_shared/Reveal";
import Spotlight from "../Spotlight";
import FaqList from "../FaqList";
import Shell, { H2, SubHero } from "../Shell";
import { company, flow } from "../../_shared/data";

export const metadata: Metadata = { title: "よくある質問 | E案 Night Kinetic | 株式会社テラス建設（デモ）" };

// よくある質問（デモ用の架空の内容）
const faqs = [
  { cat: "ご相談", q: "まだ計画が決まっていない段階でも相談できますか？", a: "はい。土地を探している段階や、建て替えか改修かで迷っている段階からご相談いただけます。現地を拝見して、できること・できないことを整理するところから始めます。" },
  { cat: "ご相談", q: "対応しているエリアを教えてください。", a: "本社のあるサンプル区を中心に、車で1時間圏内の市区町村が主な対応エリアです。公共工事や大型の建築工事は、エリア外でもご相談ください。" },
  { cat: "ご相談", q: "小さな修繕だけでもお願いできますか？", a: "水回りの入れ替えや外壁の部分補修など、小さな工事もリフォーム事業部がお受けしています。点検だけのご依頼も可能です。" },
  { cat: "お見積り・契約", q: "見積もりは無料ですか？", a: "現地調査と概算のお見積りは無料です。詳細な設計や構造の検討が必要な場合は、事前に内容と進め方をご説明します。" },
  { cat: "お見積り・契約", q: "見積書はどのくらい細かく出してもらえますか？", a: "工種ごと・項目ごとに数量と単価を記載した見積書をお出しします。比較しやすいよう、仕様を変えた場合の差額もあわせてご提示します。" },
  { cat: "お見積り・契約", q: "契約から着工まではどのくらいかかりますか？", a: "工事の内容によりますが、住宅やリフォームで1〜2か月、建築工事では確認申請などを含めて3〜6か月が目安です。" },
  { cat: "工事中", q: "近隣へのあいさつはしてもらえますか？", a: "着工前に担当者が近隣の皆さまへごあいさつに伺い、工期・作業時間・車両の出入りをご説明します。工事中のご連絡窓口もお伝えします。" },
  { cat: "工事中", q: "工事の進み具合はどうやって確認できますか？", a: "週に1回、写真付きの工事報告をお送りします。現場カメラの映像をご覧いただける工事もあります。" },
  { cat: "工事中", q: "住みながら・営業しながらの工事はできますか？", a: "できます。作業する範囲と時間を区切り、仮設の通路や養生を設けて、暮らしやお店の営業への影響を小さくします。" },
  { cat: "引き渡し後", q: "引き渡し後の点検はありますか？", a: "1年・5年・10年の定期点検を行います。点検の時期が近づいたら、こちらからご連絡します。" },
  { cat: "引き渡し後", q: "不具合が見つかったときはどうすればいいですか？", a: "お電話で担当者または本社にご連絡ください。内容を伺い、できるだけ早く現地に伺います。" },
  { cat: "引き渡し後", q: "図面や工事の記録はもらえますか？", a: "竣工図・工事写真・検査記録をまとめてお渡しします。社内でも保管していますので、将来の改修の際にもお役立てください。" },
];

const prepare = [
  { en: "PLACE", ja: "場所がわかるもの", text: "住所や地図。土地・建物の場所を教えてください。" },
  { en: "DRAWING", ja: "図面・資料", text: "お手元にあれば、既存の図面や登記の資料。" },
  { en: "PHOTO", ja: "現状の写真", text: "気になる箇所をスマートフォンで撮ったもので十分です。" },
  { en: "SCHEDULE", ja: "ご希望の時期", text: "いつまでに完成させたいか、おおよその時期。" },
  { en: "PRIORITY", ja: "大切にしたいこと", text: "広さ・性能・デザイン・工期など、優先したいこと。" },
  { en: "QUESTION", ja: "聞いてみたいこと", text: "メモにしておいていただくと、打ち合わせがスムーズです。" },
];

export default function EFaq() {
  return (
    <Shell current="faq" introWord="FAQ">
      <SubHero en="Q & A" ja="よくある質問" crumb="FAQ" lead="ご相談の前によくいただく質問をまとめました。ここにないことも、お気軽にお電話でお尋ねください。" />

      {/* 質問 */}
      <section className={s.section}>
        <H2 en="QUESTIONS" ja="カテゴリから探す" />
        <FaqList items={faqs} />
        <p className={s.note}>※回答の内容はデモ用の架空のものです。</p>
      </section>

      {/* 相談までの流れ */}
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
        </div>
      </section>

      {/* 準備いただくもの */}
      <section className={s.section}>
        <H2 en="PREPARE" ja="ご相談の前にあると便利なもの" />
        <div className={s.techGrid3}>
          {prepare.map((p, i) => (
            <Reveal key={p.en} delay={(i % 3) * 110} variant="up">
              <Spotlight className={s.tech}>
                <p className={s.techEn}>{p.en}</p>
                <h3>{p.ja}</h3>
                <p>{p.text}</p>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 窓口 */}
      <section className={s.section}>
        <Reveal variant="clip">
          <div className={s.entry}>
            <p className={s.entryEn}>ASK US</p>
            <p className={s.entryText}>
              ご相談の窓口：{company.name} 工事相談窓口
              <br />
              TEL {company.tel}（{company.hours}）
            </p>
          </div>
        </Reveal>
      </section>
    </Shell>
  );
}
