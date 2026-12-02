/**
 * 콘텐츠 데이터 타입 정의
 * 화면 코드는 이 타입만 바라봅니다. PPT 반영 시 content/ 폴더의 데이터만 교체하면 됩니다.
 */

/** 이미지. src가 없으면 화면에 자리 표시 이미지가 표시됩니다. */
export type ImageAsset = {
  src?: string; // 예: "/images/project-01/cover.png" (public/ 기준)
  alt: string;
  /** src가 없을 때 자리 표시 이미지에 보일 문구 */
  placeholder?: string;
  /** src 대신 크게 보여줄 대표 문구 (예: 핵심 수치). '이미지 준비 중' 표시 없이 타이포 커버로 표시 */
  display?: string;
  /** 사진 자르기 기준 (CSS object-position) */
  position?: string;
};

export type Profile = {
  name: string;
  nameEn?: string;
  role: string; // 헤더·메타데이터에 쓰는 직무명
  headline: string; // INTRO 큰 헤드라인 (포지셔닝 문장)
  greeting: string; // 사진 옆 인사
  intro: string; // 사진 옆 1~2줄 소개
  photo: ImageAsset;
  siteDescription: string; // 검색엔진·공유용 설명
};

export type Expertise = {
  id: string;
  title: string;
  description: string;
  /** 관련 프로젝트 slug 목록 */
  relatedProjects: string[];
};

export type About = {
  paragraphs: string[];
  careerSummary: string; // 경력 요약 한 줄
  process?: string; // 일하는 방식 한 줄
  tools?: string[];
  expertise: Expertise[];
};

export type CareerItem = {
  id: string;
  period: string; // 예: "2020.03 — 2023.12"
  company: string;
  role: string;
  description?: string;
  highlights: string[]; // 주요 업무 2~4줄
};

export type Contact = {
  closingTitle: string;
  closingText: string;
  email: string;
  links: { label: string; href: string }[]; // 외부 프로필 (선택)
  resume: { href: string; fileName: string; isSample: boolean };
};

/* ---------- 프로젝트 상세 본문 블록 ---------- */

export type Block =
  /** 본문 섹션 제목. 측면 목차에 표시됩니다. */
  | { type: "heading"; text: string; id?: string; /** 섹션별 진행 상태 (예: 배포 완료 · 2026.11.13) */ status?: string }
  | { type: "subheading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "image"; image: ImageAsset; caption?: string; wide?: boolean }
  | { type: "gallery"; images: ImageAsset[]; columns?: 2 | 3; caption?: string }
  | {
      type: "compare";
      before: ImageAsset & { label?: string };
      after: ImageAsset & { label?: string };
      caption?: string;
      /** 가로로 긴 이미지는 위아래로 쌓아 크게 표시 */
      stack?: boolean;
      aspect?: string;
    }
  | { type: "table"; headers: string[]; rows: string[][]; caption?: string }
  | {
      type: "chart";
      title?: string;
      unit?: string;
      data: { label: string; value: number }[];
      caption?: string;
    }
  | { type: "stats"; items: { value: string; label: string }[]; caption?: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "callout"; text: string }
  | { type: "process"; steps: { title: string; text?: string }[] };

export type ProjectMeta = {
  period?: string;
  status?: string;
  organization?: string;
  role?: string;
  contribution?: string;
  tools?: string[];
};

export type Project = {
  id: string;
  slug: string; // URL: /work/[slug]/
  title: string;
  summary: string;
  category: string;
  thumbnail: ImageAsset;
  /** true면 Selected Work, false면 More Work */
  featured: boolean;
  /** 표시 순서 (작을수록 앞) */
  order: number;
  /** false면 사이트에서 숨김 */
  visible: boolean;
  /** false면 상세 페이지 없이 목록에만 표시 */
  hasDetail: boolean;
  /** true면 검색엔진 노출 제외 */
  noindex?: boolean;
  meta?: ProjectMeta;
  cover?: ImageAsset;
  blocks?: Block[];
};

/* ---------- 아카이브 (상세 페이지 없는 짧은 목록) ---------- */

export type ArchiveItem = {
  title: string;
  summary: string;
  /** 오픈 외 상태만 표기 (예: 설계, 기획안, 진행 중) */
  status?: string;
  /** 관련 상세 프로젝트 slug */
  link?: string;
};

export type ArchiveGroup = {
  id: string;
  title: string;
  items: ArchiveItem[];
};
