"use client";

import { useState } from "react";
import styles from "../nursing.module.css";

// デモ用のため送信はしない。送信ボタンで完了表示に切り替えるだけ
export default function EntryForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className={styles.done}>
        <h3>エントリーを受け付けました（デモ）</h3>
        <p>デモサイトのため、実際には送信されていません。</p>
        <button type="button" className={styles.btn} onClick={() => setSent(false)}>
          フォームに戻る
        </button>
      </div>
    );
  }

  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label>
        <span>お名前<span className={styles.req}>必須</span></span>
        <input name="name" required placeholder="山田 花子" autoComplete="name" />
      </label>
      <label>
        <span>メールアドレス<span className={styles.req}>必須</span></span>
        <input name="email" type="email" required placeholder="sample@example.com" autoComplete="email" />
      </label>
      <label>
        <span>希望の職種<span className={styles.req}>必須</span></span>
        <select name="role" required defaultValue="">
          <option value="" disabled>
            選択してください
          </option>
          <option>看護師（正職員）</option>
          <option>看護師（パート）</option>
          <option>理学療法士・作業療法士</option>
        </select>
      </label>
      <fieldset className={styles.radios}>
        <legend>ご希望</legend>
        <label>
          <input type="radio" name="kind" value="visit" defaultChecked /> まずは見学したい
        </label>
        <label>
          <input type="radio" name="kind" value="apply" /> 応募したい
        </label>
      </fieldset>
      <label>
        <span>ご質問など</span>
        <textarea name="message" rows={4} placeholder="勤務日数やオンコールについてなど、お気軽にどうぞ" />
      </label>
      <button type="submit" className={styles.btn}>
        エントリーする
      </button>
    </form>
  );
}
