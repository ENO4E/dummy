import Link from "next/link";
import s from "./e.module.css";
import Reveal from "../../_shared/Reveal";
import Scramble from "./Scramble";

export function SecHead({ tag, children }: { tag: string; children: React.ReactNode }) {
  return (
    <Reveal variant="up">
      <p className={s.secTag}>
        <Scramble text={tag} />
      </p>
      <h2 className={s.h2}>{children}</h2>
    </Reveal>
  );
}

// 下層ページの見出し：パンくずをパス風に表示し、グリッドが走る
export function PageHead({ path, tag, title, lead }: { path: string; tag: string; title: string; lead: string }) {
  return (
    <section className={s.pageHead}>
      <div className={s.grid} aria-hidden="true" />
      <div className={s.scan} aria-hidden="true" />
      <div className={s.pageHeadInner}>
        <p className={s.crumb}>
          <Link href="/hp/accounting/e/">~/sorano</Link>
          <span>/{path}</span>
          <span className={s.caret} aria-hidden="true" />
        </p>
        <p className={s.tag}>
          <Scramble text={tag} />
        </p>
        <h1 className={s.pageTitle}>{title}</h1>
        <p className={s.lead}>{lead}</p>
      </div>
    </section>
  );
}
