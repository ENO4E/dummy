import s from "./d.module.css";

// ページを移るたびに作り直される枠。落款が押され、襖が左右に開いて本文が現れる（ページ遷移の演出）
export default function DTemplate({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className={s.fusuma} aria-hidden="true">
        <span className={s.fusumaL} />
        <span className={s.fusumaR} />
        <span className={s.fusumaSeal}>空</span>
      </div>
      <div className={s.pageIn}>{children}</div>
    </>
  );
}
