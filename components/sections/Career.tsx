import { career } from "@/content/career";
import styles from "./Career.module.css";

/** CAREER — 회사별 세로 타임라인 */
export default function Career() {
  return (
    <section id="career" className="section" aria-labelledby="career-title">
      <div className="container">
        <div className="section-head">
          <h2 id="career-title" className="section-title">Career</h2>
          <p className="section-aside">경력</p>
        </div>
        <ol className={styles.timeline}>
          {career.map((c) => (
            <li key={c.id} className={`${styles.item} reveal`}>
              <p className={styles.period}>{c.period}</p>
              <div className={styles.content}>
                <h3 className={styles.company}>{c.company}</h3>
                <p className={styles.role}>{c.role}</p>
                {c.description && <p className={styles.desc}>{c.description}</p>}
                {c.highlights.length > 0 && (
                  <ul className={styles.highlights}>
                    {c.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
