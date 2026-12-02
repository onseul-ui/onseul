import Link from "next/link";
import { archive } from "@/content/archive";
import styles from "./Archive.module.css";

/** WORK 하단 아카이브 — 상세 페이지 없이 그룹별 짧은 목록 (펼쳐 보기) */
export default function Archive() {
  const total = archive.reduce((n, g) => n + g.items.length, 0);
  return (
    <div className={styles.archive}>
      <div className={styles.head}>
        <h3 className={styles.title}>Archive</h3>
        <p className="section-aside">그 밖의 프로젝트 {total}</p>
      </div>
      <p className={styles.lead}>본편에 담지 못한 프로젝트를 서비스기획 · CRM·데이터 · MD·운영으로 나눠 정리했습니다.</p>
      <div className={styles.groups}>
        {archive.map((g) => (
          <details key={g.id} className={styles.group}>
            <summary>
              <span className={styles.groupTitle}>{g.title}</span>
              <span className={styles.count}>{g.items.length}건</span>
              <span className={styles.chev} aria-hidden="true" />
            </summary>
            <ul className={styles.list}>
              {g.items.map((it) => (
                <li key={it.title} className={styles.item}>
                  <p className={styles.itemTitle}>
                    {it.title}
                    {it.status && (
                      <span className={styles.status}>
                        <span className="sr-only">상태: </span>
                        {it.status}
                      </span>
                    )}
                  </p>
                  <p className={styles.summary}>{it.summary}</p>
                  {it.link && (
                    <Link href={`/work/${it.link}/`} className={`text-link ${styles.more}`}>
                      관련 프로젝트 보기
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </div>
  );
}
