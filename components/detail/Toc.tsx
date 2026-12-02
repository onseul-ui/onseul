"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Detail.module.css";

export type TocItem = { id: string; text: string };

/** 본문 목차 — PC: 왼쪽 고정 목록 / 모바일·태블릿: 상단에 붙는 가로 스크롤 목차 */
export default function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const barRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const onScroll = () => {
      const line = Math.max(window.innerHeight * 0.3, 300); // 목차 클릭 후 소제목이 멈추는 위치보다 아래
      let cur = els[0]?.id;
      for (const el of els) if (el.getBoundingClientRect().top <= line) cur = el.id;
      // 페이지 끝에 닿으면 마지막 섹션
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        cur = els[els.length - 1]?.id ?? cur;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  // 모바일 목차에서 현재 항목이 보이도록 가로 스크롤
  useEffect(() => {
    const bar = barRef.current;
    const el = bar?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!bar || !el || bar.scrollWidth <= bar.clientWidth) return;
    bar.scrollTo({ left: el.offsetLeft - 16, behavior: "smooth" });
  }, [active]);

  return (
    <div className={styles.tocWrap}>
      <nav className={styles.toc} aria-label="본문 목차">
        <p className={styles.tocTitle}>목차</p>
        <ol>
          {items.map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                className={active === i.id ? styles.tocActive : undefined}
                aria-current={active === i.id ? "true" : undefined}
              >
                {i.text}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <nav className={styles.tocBar} aria-label="본문 목차 (모바일)">
        <ol ref={barRef}>
          {items.map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                data-id={i.id}
                className={active === i.id ? styles.tocBarActive : undefined}
                aria-current={active === i.id ? "true" : undefined}
              >
                {i.text}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
