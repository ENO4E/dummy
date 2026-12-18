import s from "./e.module.css";

// ページを開くたび（E案内のページ移動でも）、青と黒の幕が上へ抜けてから中身が現れる
export default function DesignETemplate({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className={s.curtain} aria-hidden="true">
        <span className={s.curtainInk} />
        <span className={s.curtainBlue}>
          <b>LUMINA®</b>
        </span>
      </div>
      <div className={s.enter}>{children}</div>
    </>
  );
}
