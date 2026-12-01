import type { ImageAsset } from "@/content/types";
import { asset } from "@/lib/site";
import styles from "./Media.module.css";

/** 하늘색 면 위에 화면(이미지 또는 자리 표시)을 띄우는 프레임 — 프로젝트 카드·대표 이미지용 */
export function Frame({
  image,
  aspect = "16 / 10",
  size = "md",
  priority = false,
}: {
  image: ImageAsset;
  aspect?: string;
  size?: "sm" | "md" | "lg";
  priority?: boolean;
}) {
  return (
    <div className={`${styles.frame} ${styles[size]}`} style={{ aspectRatio: aspect }}>
      {image.display && !image.src ? (
        <p className={styles.display} role="img" aria-label={image.alt}>
          {image.display}
        </p>
      ) : image.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className={styles.frameImg}
          src={asset(image.src)}
          alt={image.alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      ) : (
        <Placeholder label={image.placeholder ?? image.alt} alt={image.alt} />
      )}
    </div>
  );
}

/** 본문 이미지: 실제 이미지는 그대로, 없으면 프레임 자리 표시 */
export function Picture({ image, aspect = "16 / 9" }: { image: ImageAsset; aspect?: string }) {
  if (!image.src) return <Frame image={image} aspect={aspect} size="lg" />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={styles.picture} src={asset(image.src)} alt={image.alt} loading="lazy" decoding="async" />
  );
}

/** 이미지가 없을 때 보이는 자리 표시 (임시 콘텐츠임을 명시) */
function Placeholder({ label, alt }: { label: string; alt: string }) {
  return (
    <div className={styles.mock} role="img" aria-label={`${alt} (이미지 준비 중)`}>
      <div className={styles.mockBar}>
        <i />
        <i />
        <i />
      </div>
      <div className={styles.mockBody}>
        <span className={styles.mockLabel}>{label}</span>
        <span className={styles.mockNote}>이미지 준비 중</span>
        <span className={styles.mockLines} aria-hidden="true">
          <b style={{ width: "72%" }} />
          <b style={{ width: "54%" }} />
          <b style={{ width: "64%" }} />
        </span>
      </div>
    </div>
  );
}

/** 프로필 사진 (없으면 원형 자리 표시) */
export function Avatar({ image, size = 132 }: { image: ImageAsset; size?: number }) {
  return (
    <div className={styles.avatar} style={{ width: size, height: size }}>
      {image.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset(image.src)} alt={image.alt} style={{ objectPosition: image.position }} />
      ) : (
        <span role="img" aria-label={`${image.alt} (준비 중)`}>
          {image.placeholder ?? "PHOTO"}
        </span>
      )}
    </div>
  );
}
