import s from "./i.module.css";

// ページを開くたび（I案のページ移動でも）、紙が1枚めくれてから誌面が現れる
export default function DesignITemplate({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className={s.turn} aria-hidden="true">
        <span className={s.turnSheet}>
          <b>LUMINA</b>
          <small>Vol.12 — Winter 2026</small>
        </span>
        <span className={s.turnShadow} />
      </div>
      <div className={s.enter}>{children}</div>
    </>
  );
}
