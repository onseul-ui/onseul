"use client";

import { useEffect, useState } from "react";
import styles from "./Detail.module.css";

export type TocItem = { id: string; text: string };

/** PC 측면 목차 — 현재 읽는 위치 강조 */
export default function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.3;
      let cur = els[0]?.id;
      for (const el of els) if (el.offsetTop <= y) cur = el.id;
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  if (items.length < 2) return null;
  return (
    <nav className={styles.toc} aria-label="본문 목차">
      <p className={styles.tocTitle}>목차</p>
      <ol>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} className={active === i.id ? styles.tocActive : undefined} aria-current={active === i.id ? "true" : undefined}>
              {i.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
