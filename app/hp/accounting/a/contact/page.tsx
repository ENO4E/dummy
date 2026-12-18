import type { Metadata } from "next";
import styles from "../hp.module.css";
import { office } from "../../_shared/data";
import ContactForm from "./ContactForm";
import Reveal from "../../../_shared/Reveal";

export const metadata: Metadata = { title: "お問い合わせ" };

export default function Contact() {
  return (
    <>
      <section className={styles.pageHead}>
        <span className={styles.headBlob} aria-hidden="true" />
        <div className={styles.inner}>
          <h1 className={styles.fadeUp}>お問い合わせ</h1>
          <p className={`${styles.fadeUp} ${styles.d2}`}>
            お電話（{office.tel}）またはフォームからご連絡ください。2営業日以内にご返信します。
          </p>
        </div>
      </section>
      <section className={styles.section}>
        <div className={`${styles.inner} ${styles.narrow}`}>
          <Reveal variant="up">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
