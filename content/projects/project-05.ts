import type { Project } from "../types";

// [임시 데이터]
export const project05: Project = {
  id: "p05",
  slug: "project-05",
  title: "Project 05",
  summary: "프로젝트 한 줄 요약 입력 예정",
  category: "Category C",
  thumbnail: { alt: "Project 05 썸네일", placeholder: "Project 05" },
  featured: false,
  order: 5,
  visible: true,
  hasDetail: true,
  meta: {
    period: "YYYY.MM — YYYY.MM",
    role: "역할 입력 예정",
    tools: ["도구 1", "도구 2"],
  },
  cover: { alt: "Project 05 대표 이미지", placeholder: "Project 05 · Cover" },
  blocks: [
    { type: "heading", text: "배경 · 문제" },
    { type: "paragraph", text: "프로젝트 배경 설명 입력 예정. (임시 문구)" },
    { type: "heading", text: "역할" },
    { type: "paragraph", text: "역할 설명 입력 예정. (임시 문구)" },
    { type: "heading", text: "진행 과정" },
    { type: "image", image: { alt: "진행 과정 이미지", placeholder: "Image" } },
    { type: "paragraph", text: "진행 과정 설명 입력 예정. (임시 문구)" },
    { type: "heading", text: "결과" },
    { type: "paragraph", text: "결과 설명 입력 예정. (임시 문구)" },
  ],
};
