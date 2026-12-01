import Link from "next/link";
import { featuredProjects, moreProjects } from "@/content/projects";
import ProjectCard from "../ProjectCard";
import Archive from "./Archive";
import styles from "./Work.module.css";

/** WORK — Selected Work(1번 풀폭 + 나머지 2열) + More Work(컴팩트 목록) */
export default function Work() {
  const [first, ...rest] = featuredProjects;
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <div className="section-head">
          <h2 id="work-title" className="section-title">Selected Work</h2>
          <p className="section-aside">대표 프로젝트 {featuredProjects.length}</p>
        </div>

        {first && (
          <div className="reveal">
            <ProjectCard project={first} size="lg" />
          </div>
        )}
        {rest.length > 0 && (
          <div className={styles.grid}>
            {rest.map((p) => (
              <div key={p.id} className="reveal">
                <ProjectCard project={p} />
              </div>
            ))}
          </div>
        )}

        {moreProjects.length > 0 && (
          <div className={styles.more}>
            <div className={styles.moreHead}>
              <h3 className={styles.moreTitle}>More Work</h3>
              <p className="section-aside">추가 경험 {moreProjects.length}</p>
            </div>
            <ul className={styles.list}>
              {moreProjects.map((p) => {
                const inner = (
                  <>
                    <span className={`tag ${styles.tag}`}>{p.category}</span>
                    <span className={styles.name}>{p.title}</span>
                    <span className={styles.summary}>{p.summary}</span>
                    <span className={styles.arrow} aria-hidden="true">
                      {p.hasDetail ? "→" : ""}
                    </span>
                  </>
                );
                return (
                  <li key={p.id} className="reveal">
                    {p.hasDetail ? (
                      <Link href={`/work/${p.slug}/`} className={styles.row}>
                        {inner}
                      </Link>
                    ) : (
                      <div className={`${styles.row} ${styles.static}`}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <Archive />
      </div>
    </section>
  );
}
