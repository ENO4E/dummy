"use client";

import { useEffect, useState } from "react";
import s from "./e.module.css";

// 閲覧している端末の時刻から「いま窓口が開いているか」を表示する（デモ用の表示。平日 8:30〜17:30 を受付時間とする）
function statusOf(d: Date) {
  const day = d.getDay();
  const min = d.getHours() * 60 + d.getMinutes();
  const open = day >= 1 && day <= 5 && min >= 8 * 60 + 30 && min < 17 * 60 + 30;
  return open ? { open, label: "窓口受付中" } : { open, label: "時間外・緊急電話のみ" };
}

export default function LiveStatus() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 20000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  const st = now ? statusOf(now) : null;
  const time = now ? `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}` : "--:--";

  return (
    <span className={`${s.live} ${st?.open ? s.liveOpen : ""}`}>
      <i aria-hidden="true" />
      <span>NOW {time}</span>
      <span>{st ? st.label : "…"}</span>
    </span>
  );
}
