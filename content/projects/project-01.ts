import type { Project } from "../types";

// [임시 데이터] 상세 본문에서 사용할 수 있는 모든 블록 유형을 보여주는 예시 프로젝트입니다.
export const project01: Project = {
  id: "p01",
  slug: "project-01",
  title: "Project 01",
  summary: "프로젝트 한 줄 요약 입력 예정",
  category: "Category A",
  thumbnail: { alt: "Project 01 썸네일", placeholder: "Project 01" },
  featured: true,
  order: 1,
  visible: true,
  hasDetail: true,
  meta: {
    period: "YYYY.MM — YYYY.MM",
    organization: "소속 입력 예정",
    role: "역할 입력 예정",
    contribution: "기여도 입력 예정",
    tools: ["도구 1", "도구 2", "도구 3"],
  },
  cover: { alt: "Project 01 대표 이미지", placeholder: "Project 01 · Cover" },
  blocks: [
    { type: "heading", text: "배경 · 문제" },
    {
      type: "paragraph",
      text: "프로젝트 배경 설명이 들어갈 자리입니다. 어떤 상황에서 어떤 문제가 있었는지 설명합니다. (임시 문구 — 아래 블록들은 상세 페이지에서 사용할 수 있는 형식 예시입니다)",
    },
    { type: "callout", text: "핵심 문제 정의 한 문장이 들어갈 자리입니다. (강조 블록 예시)" },
    {
      type: "list",
      items: ["문제 요인 1 입력 예정", "문제 요인 2 입력 예정", "문제 요인 3 입력 예정"],
    },
    { type: "heading", text: "역할" },
    {
      type: "paragraph",
      text: "본인이 직접 수행한 업무와 협업한 업무를 구분해 설명할 자리입니다. (임시 문구)",
    },
    {
      type: "table",
      headers: ["구분", "직접 수행", "협업"],
      rows: [
        ["항목 1", "내용 입력 예정", "내용 입력 예정"],
        ["항목 2", "내용 입력 예정", "내용 입력 예정"],
        ["항목 3", "내용 입력 예정", "—"],
      ],
      caption: "표 블록 예시",
    },
    { type: "heading", text: "진행 과정" },
    {
      type: "process",
      steps: [
        { title: "단계 1", text: "단계 설명 입력 예정" },
        { title: "단계 2", text: "단계 설명 입력 예정" },
        { title: "단계 3", text: "단계 설명 입력 예정" },
        { title: "단계 4", text: "단계 설명 입력 예정" },
      ],
    },
    {
      type: "image",
      image: { alt: "진행 과정 화면 예시", placeholder: "Image · 화면 캡처" },
      caption: "이미지 블록 예시 — 클릭하면 크게 볼 수 있습니다",
    },
    {
      type: "compare",
      before: { alt: "개선 전 화면", placeholder: "Before", label: "개선 전" },
      after: { alt: "개선 후 화면", placeholder: "After", label: "개선 후" },
      caption: "전후 비교 블록 예시",
    },
    {
      type: "gallery",
      columns: 3,
      images: [
        { alt: "산출물 1", placeholder: "Gallery 1" },
        { alt: "산출물 2", placeholder: "Gallery 2" },
        { alt: "산출물 3", placeholder: "Gallery 3" },
      ],
      caption: "갤러리 블록 예시",
    },
    { type: "heading", text: "결과" },
    {
      type: "stats",
      items: [
        { value: "00%", label: "지표 1 입력 예정" },
        { value: "0.0x", label: "지표 2 입력 예정" },
        { value: "000", label: "지표 3 입력 예정" },
      ],
      caption: "숫자 강조 블록 예시 — 실제 수치로 교체 예정",
    },
    {
      type: "chart",
      title: "차트 블록 예시",
      unit: "",
      data: [
        { label: "항목 A", value: 40 },
        { label: "항목 B", value: 65 },
        { label: "항목 C", value: 30 },
        { label: "항목 D", value: 80 },
      ],
      caption: "예시 값입니다. 실제 데이터로 교체 예정",
    },
    { type: "heading", text: "회고" },
    {
      type: "quote",
      text: "프로젝트를 통해 배운 점 또는 인상적인 피드백이 들어갈 자리입니다. (인용 블록 예시)",
    },
    { type: "paragraph", text: "회고 내용 입력 예정." },
  ],
};
