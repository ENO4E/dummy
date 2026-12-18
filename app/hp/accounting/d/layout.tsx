import Link from "next/link";
import { Yuji_Syuku, Zen_Old_Mincho } from "next/font/google";
import s from "./d.module.css";
import DemoBar from "../../_shared/DemoBar";
import InView from "./InView";
import { Tate } from "./parts";
import { office } from "../_shared/data";

const mincho = Zen_Old_Mincho({ weight: ["400", "700", "900"], subsets: ["latin"], preload: false, display: "swap" });
const fude = Yuji_Syuku({ weight: "400", subsets: ["latin"], preload: false, display: "swap", variable: "--fude" });

const base = "/hp/accounting/d/";

// D案 Wa Modern の共通の枠（ヘッダー・ご相談の帯・フッター）。トップと下層ページで共有する
export default function DLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${s.site} ${mincho.className} ${fude.variable}`}>
      <DemoBar industry="accounting" current="d" />
      <span className={s.progress} aria-hidden="true" />

      <header className={s.header}>
        <Link href={base} className={s.logo}>
          <span className={s.logoSeal} aria-hidden="true">空</span>
          <span>
            <small>税理士法人（デモ）</small>
            {office.name}
          </span>
        </Link>
        <nav className={s.nav}>
          <Link href={`${base}inheritance/`}>相続・承継</Link>
          <Link href={`${base}services/`}>業務・顧問料</Link>
          <Link href={`${base}column/`}>お知らせ・コラム</Link>
          <Link href={`${base}about/`}>事務所案内</Link>
          <a href="#contact" className={s.navCta}>ご相談</a>
        </nav>
      </header>

      {children}

      <section id="contact" className={s.cta}>
        <div className={`${s.ink} ${s.inkCta}`} aria-hidden="true" />
        <div className={s.ctaInner}>
          <InView className={s.ctaTitleWrap} onClass={s.on}>
            <h2 className={s.ctaTitle}>
              <Tate text="まずは、" base={0} step={140} />
              <Tate text="お話から。" base={560} step={140} />
            </h2>
          </InView>
          <div className={s.ctaBody}>
            <p>
              初回のご相談は無料です。ご家族おそろいでも、おひとりでも。
              <br />
              オンラインでの面談も承っております。
            </p>
            <p className={s.ctaTel}>{office.tel}</p>
            <p className={s.ctaHours}>{office.hours}</p>
            <a href={`tel:${office.tel}`} className={s.btnShu}>お電話でご相談</a>
          </div>
          <InView className={s.ctaSealWrap} onClass={s.on}>
            <span className={s.ctaSeal} aria-hidden="true">
              空野
              <br />
              之印
            </span>
          </InView>
        </div>
      </section>

      <footer className={s.footer}>
        <nav className={s.footerNav}>
          <Link href={base}>トップ</Link>
          <Link href={`${base}inheritance/`}>相続・事業承継</Link>
          <Link href={`${base}services/`}>業務のご案内・顧問料</Link>
          <Link href={`${base}column/`}>お知らせ・コラム</Link>
          <Link href={`${base}about/`}>事務所案内・アクセス</Link>
        </nav>
        <p className={s.footerName}>{office.name}</p>
        <p>{office.address}</p>
        <p>
          TEL {office.tel}　{office.hours}
        </p>
        <p className={s.small}>※デモ用の架空の会社です。掲載の名称・住所・電話番号・料金・人物はすべて例示です。</p>
        <p className={s.copy}>© {office.nameEn}</p>
      </footer>
    </div>
  );
}
