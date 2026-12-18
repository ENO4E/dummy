import s from "./e.module.css";

// ページを移るたびに作り直される枠。走査線が横切り、本文がせり上がる（ページ遷移の演出）
export default function ETemplate({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span className={s.wipe} aria-hidden="true" />
      <div className={s.pageIn}>{children}</div>
    </>
  );
}
