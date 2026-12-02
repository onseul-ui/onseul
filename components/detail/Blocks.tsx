import type { Block } from "@/content/types";
import { Frame, Picture } from "../Media";
import Zoomable from "./Zoomable";
import styles from "./Detail.module.css";

export function headingId(index: number) {
  return `section-${index + 1}`;
}

/** 본문 블록 렌더러. 새 블록 유형은 content/types.ts와 여기에 추가합니다. */
export default function Blocks({ blocks }: { blocks: Block[] }) {
  let h = 0;
  return (
    <div className={styles.blocks}>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "heading": {
            const id = b.id ?? headingId(h++);
            return (
              <h2 key={i} id={id} className={styles.h2}>
                {b.text}
                {b.status && (
                  <span className={styles.h2Status}>
                    <span className="sr-only">상태: </span>
                    {b.status}
                  </span>
                )}
              </h2>
            );
          }
          case "subheading":
            return <h3 key={i} className={styles.h3}>{b.text}</h3>;
          case "paragraph":
            return <p key={i} className={styles.p}>{b.text}</p>;
          case "list": {
            const L = b.ordered ? "ol" : "ul";
            return (
              <L key={i} className={styles.list}>
                {b.items.map((t, j) => (
                  <li key={j}>{t}</li>
                ))}
              </L>
            );
          }
          case "image":
            return (
              <figure key={i} className={`${styles.figure} ${b.wide ? styles.wide : ""}`}>
                <Zoomable label={b.image.alt}>
                  <Picture image={b.image} />
                </Zoomable>
                {b.caption && <figcaption>{b.caption}</figcaption>}
              </figure>
            );
          case "gallery":
            return (
              <figure key={i} className={styles.figure}>
                <div className={styles.gallery} style={{ ["--cols" as string]: b.columns ?? 2 }}>
                  {b.images.map((img, j) => (
                    <Zoomable key={j} label={img.alt}>
                      <Frame image={img} aspect="4 / 3" size="lg" />
                    </Zoomable>
                  ))}
                </div>
                {b.caption && <figcaption>{b.caption}</figcaption>}
              </figure>
            );
          case "compare":
            return (
              <figure key={i} className={styles.figure}>
                <div className={`${styles.compare} ${b.stack ? styles.stack : ""}`}>
                  {[b.before, b.after].map((img, j) => (
                    <div key={j}>
                      <p className={`${styles.compareLabel} ${j === 1 ? styles.after : ""}`}>
                        {img.label ?? (j === 0 ? "Before" : "After")}
                      </p>
                      <Zoomable label={img.alt}>
                        <Frame image={img} aspect={b.aspect ?? "4 / 3"} size="lg" />
                      </Zoomable>
                    </div>
                  ))}
                </div>
                {b.caption && <figcaption>{b.caption}</figcaption>}
              </figure>
            );
          case "table":
            return (
              <figure key={i} className={styles.figure}>
                <div className={styles.tableWrap} tabIndex={0} role="region" aria-label={b.caption ?? "표"}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        {b.headers.map((t, j) => (
                          <th key={j} scope="col">{t}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {b.rows.map((r, j) => (
                        <tr key={j}>
                          {r.map((c, k) => (k === 0 ? <th key={k} scope="row">{c}</th> : <td key={k}>{c}</td>))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {b.caption && <figcaption>{b.caption}</figcaption>}
              </figure>
            );
          case "chart": {
            const max = Math.max(...b.data.map((d) => d.value), 1);
            return (
              <figure key={i} className={`${styles.figure} ${styles.chart}`}>
                {b.title && <p className={styles.chartTitle}>{b.title}</p>}
                <ul>
                  {b.data.map((d, j) => (
                    <li key={j}>
                      <span className={styles.chartLabel}>{d.label}</span>
                      <span className={styles.chartTrack}>
                        <span className={styles.chartBar} style={{ width: `${(d.value / max) * 100}%` }} />
                      </span>
                      <span className={styles.chartValue}>
                        {d.value}
                        {b.unit}
                      </span>
                    </li>
                  ))}
                </ul>
                {b.caption && <figcaption>{b.caption}</figcaption>}
              </figure>
            );
          }
          case "stats":
            return (
              <figure key={i} className={styles.figure}>
                <dl className={styles.stats}>
                  {b.items.map((s, j) => (
                    <div key={j}>
                      <dd>{s.value}</dd>
                      <dt>{s.label}</dt>
                    </div>
                  ))}
                </dl>
                {b.caption && <figcaption>{b.caption}</figcaption>}
              </figure>
            );
          case "quote":
            return (
              <blockquote key={i} className={styles.quote}>
                <p>{b.text}</p>
                {b.cite && <cite>— {b.cite}</cite>}
              </blockquote>
            );
          case "callout":
            return <p key={i} className={styles.callout}>{b.text}</p>;
          case "process":
            return (
              <ol key={i} className={styles.process}>
                {b.steps.map((s, j) => (
                  <li key={j}>
                    <span className={styles.stepNum}>{String(j + 1).padStart(2, "0")}</span>
                    <strong>{s.title}</strong>
                    {s.text && <p>{s.text}</p>}
                  </li>
                ))}
              </ol>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

export function getToc(blocks: Block[]) {
  let h = 0;
  return blocks
    .filter((b): b is Extract<Block, { type: "heading" }> => b.type === "heading")
    .map((b) => ({ id: b.id ?? headingId(h++), text: b.text }));
}
