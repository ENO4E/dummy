import s from "./e.module.css";

// ページを開くたび（E案内のページ移動でも）、黒と青の幕が上へ抜けてから中身が現れる。
// 青い幕の上では 0→100% の読み込みカウンターと細いバーが走る
export default function DesignETemplate({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className={s.curtain} aria-hidden="true">
        <span className={s.curtainInk} />
        <span className={s.curtainBlue}>
          <b>LUMINA®</b>
          <span className={s.curtainCount} />
          <span className={s.curtainBar} />
        </span>
      </div>
      <div className={s.enter}>{children}</div>
    </>
  );
}
