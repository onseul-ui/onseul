import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { detailProjects, getProject, getRelatedProjects } from "@/content/projects";
import { Frame } from "@/components/Media";
import ProjectCard from "@/components/ProjectCard";
import Blocks, { getToc } from "@/components/detail/Blocks";
import Toc from "@/components/detail/Toc";
import styles from "@/components/detail/Detail.module.css";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return detailProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}/` },
    robots: p.noindex ? { index: false, follow: true } : undefined,
    openGraph: { title: p.title, description: p.summary },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const blocks = project.blocks ?? [];
  const toc = getToc(blocks);
  const related = getRelatedProjects(project.slug, 3);
  const m = project.meta ?? {};
  const metaRows = [
    { label: "기간", value: m.period },
    { label: "상태", value: m.status },
    { label: "소속", value: m.organization },
    { label: "역할", value: m.role },
    { label: "기여도", value: m.contribution },
    { label: "도구", value: m.tools?.join(", ") },
  ].filter((r) => r.value);

  return (
    <article>
      <div className="container">
        <Link href="/#work" className={styles.back}>
          ← Work
        </Link>

        <header className={styles.hero}>
          <span className="tag">{project.category}</span>
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.summary}>{project.summary}</p>
          {metaRows.length > 0 && (
            <dl className={styles.meta}>
              {metaRows.map((r) => (
                <div key={r.label}>
                  <dt>{r.label}</dt>
                  <dd>{r.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {project.cover && (
            <div className={styles.cover}>
              <Frame image={project.cover} aspect="16 / 8" size="lg" priority />
            </div>
          )}
        </header>

        <div className={styles.layout}>
          {/* 목차가 없어도 왼쪽 칸을 유지해 본문이 좁은 목차 칸으로 들어가지 않도록 함 */}
          {toc.length >= 2 ? <Toc items={toc} /> : <div aria-hidden="true" />}
          <Blocks blocks={blocks} />
        </div>

        {related.length > 0 && (
          <section className={styles.related} aria-labelledby="related-title">
            <div className="section-head">
              <h2 id="related-title" className="section-title">다른 프로젝트</h2>
              <Link href="/#work" className="section-aside text-link">
                전체 프로젝트 보기
              </Link>
            </div>
            <div className={styles.relatedGrid}>
              {related.map((p) => (
                <ProjectCard key={p.id} project={p} size="sm" />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
