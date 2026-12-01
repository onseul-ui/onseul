import Link from "next/link";
import type { Project } from "@/content/types";
import { Frame } from "./Media";
import styles from "./ProjectCard.module.css";

/** 레퍼런스 7: 하늘색 면 위 캡처 + 아래 라벨·제목·요약 */
export default function ProjectCard({
  project,
  size = "md",
  headingLevel = 3,
}: {
  project: Project;
  size?: "md" | "lg" | "sm";
  headingLevel?: 3 | 4;
}) {
  const H = `h${headingLevel}` as "h3" | "h4";
  return (
    <article className={`${styles.card} ${styles[size]}`}>
      <Link href={`/work/${project.slug}/`} className={styles.link}>
        <div className={styles.media}>
          <Frame image={project.thumbnail} aspect={size === "lg" ? "16 / 8" : "16 / 10"} size={size === "sm" ? "sm" : "md"} />
        </div>
        <div className={styles.body}>
          <span className="tag">{project.category}</span>
          <H className={styles.title}>
            {project.title}
            <span className={styles.arrow} aria-hidden="true">→</span>
          </H>
          <p className={styles.summary}>{project.summary}</p>
        </div>
      </Link>
    </article>
  );
}
