import Link from "next/link";
import { about } from "@/content/about";
import { projects } from "@/content/projects";
import styles from "./About.module.css";

/** ABOUT — 소개 + 경력 요약 + 역량 카드(관련 프로젝트 연결) */
export default function About() {
  const bySlug = new Map(projects.map((p) => [p.slug, p]));
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <div className="section-head">
          <h2 id="about-title" className="section-title">About</h2>
          <p className="section-aside">소개 · 핵심 역량</p>
        </div>

        <div className={`${styles.intro} reveal`}>
          <p className={styles.summary}>{about.careerSummary}</p>
          <div className={styles.paragraphs}>
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {(about.process || about.tools) && (
              <dl className={styles.facts}>
                {about.process && (
                  <div>
                    <dt>일하는 방식</dt>
                    <dd>{about.process}</dd>
                  </div>
                )}
                {about.tools && (
                  <div>
                    <dt>도구</dt>
                    <dd>{about.tools.join(" · ")}</dd>
                  </div>
                )}
              </dl>
            )}
          </div>
        </div>

        <h3 className={styles.subTitle}>핵심 역량</h3>
        <ul className={styles.grid}>
          {about.expertise.map((e, i) => {
            const related = e.relatedProjects.map((s) => bySlug.get(s)).filter((p) => p);
            return (
              <li key={e.id} className={`${styles.card} reveal`}>
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <h4 className={styles.cardTitle}>{e.title}</h4>
                <p className={styles.cardDesc}>{e.description}</p>
                {related.length > 0 && (
                  <p className={styles.related}>
                    <span>관련 프로젝트</span>
                    {related.map((p) =>
                      p!.hasDetail ? (
                        <Link key={p!.slug} href={`/work/${p!.slug}/`} className="text-link">
                          {p!.title}
                        </Link>
                      ) : (
                        <span key={p!.slug}>{p!.title}</span>
                      )
                    )}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
