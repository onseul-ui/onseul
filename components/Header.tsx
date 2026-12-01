"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS, asset } from "@/lib/site";
import styles from "./Header.module.css";

type Props = { siteName: string; resumeHref: string };

export default function Header({ siteName, resumeHref }: Props) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // 현재 보고 있는 섹션 강조 (메인에서만)
  useEffect(() => {
    if (!isHome) {
      setActive(null);
      return;
    }
    const sections = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => !!el
    );
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let current: string | null = null;
      for (const s of sections) if (s.offsetTop <= y) current = s.id;
      // 페이지 끝에 닿으면 마지막 섹션
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = sections[sections.length - 1]?.id ?? current;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 모바일 메뉴: ESC로 닫기, 배경 스크롤 잠금, 첫 링크로 포커스
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // 화면이 넓어지면 메뉴 닫기
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const onLogo = (e: React.MouseEvent) => {
    if (isHome) {
      e.preventDefault();
      window.history.replaceState(null, "", window.location.pathname);
      window.scrollTo({ top: 0 });
    }
  };

  const resume = asset(resumeHref);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo} onClick={onLogo}>
          {siteName}
        </Link>

        <nav className={styles.nav} aria-label="주요 메뉴">
          <ul>
            {NAV_ITEMS.map((n) => (
              <li key={n.id}>
                <Link
                  href={`/#${n.id}`}
                  className={active === n.id ? styles.active : undefined}
                  aria-current={active === n.id ? "true" : undefined}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={resume} target="_blank" rel="noopener" className="btn btn--sm">
            이력서
          </a>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`${styles.bars} ${open ? styles.barsOpen : ""}`} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`${styles.mobile} ${open ? styles.mobileOpen : ""}`}
        hidden={!open}
      >
        <nav aria-label="모바일 메뉴" className="container">
          <ul>
            {NAV_ITEMS.map((n) => (
              <li key={n.id}>
                <Link href={`/#${n.id}`} onClick={() => setOpen(false)}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={resume} target="_blank" rel="noopener" className="btn" onClick={() => setOpen(false)}>
            이력서 보기
          </a>
        </nav>
      </div>
    </header>
  );
}
