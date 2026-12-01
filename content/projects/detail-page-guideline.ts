import type { Project } from "../types";

// 출처: PPT 32번 슬라이드
const img = (f: string) => `/images/projects/detail-page-guideline/${f}`;

export const detailPageGuideline: Project = {
  id: "a04",
  slug: "detail-page-guideline",
  title: "상품 유형별 상세페이지 정보 구성 기준",
  summary: "일반 상품과 베이커리 생지처럼 상품 유형에 따라 고객이 확인해야 할 정보가 달라, 상세페이지 구성을 구분했습니다.",
  category: "상품정보 품질",
  thumbnail: { src: img("styled-image.png"), alt: "상세페이지 연출 이미지 예시" },
  featured: false,
  order: 9,
  visible: true,
  hasDetail: true,
  meta: { organization: "엠즈푸드시스템 · 오늘고PLUS", role: "MD" },
  blocks: [
    { type: "heading", text: "공통 구성" },
    {
      type: "list",
      items: ["브랜드 · 정제된 상품명", "대표 이미지: 썸네일 재사용", "설명 2~3줄", "한글표시사항"],
    },
    { type: "heading", text: "유형별 구성" },
    {
      type: "table",
      headers: ["", "일반 상품", "베이커리 · 생지"],
      rows: [
        ["사진", "상품 특성에 따라 연출 사진을 상세 설명으로 대체하거나 설명 보완 가능", "가능한 경우에만 조리 전·후 사진 구성"],
        ["필수 정보", "공통 구성", "상세페이지 제작 요청 시 레시피 정보 반드시 입력"],
      ],
    },
    {
      type: "gallery",
      columns: 2,
      images: [
        { src: img("styled-image.png"), alt: "일반 상품 연출 이미지 구간" },
        { src: img("recipe-section.png"), alt: "베이커리 레시피 정보 구간" },
      ],
      caption: "일반 상품의 연출 이미지 구간(왼쪽)과 베이커리·생지의 레시피 정보 구간(오른쪽)",
    },
    {
      type: "gallery",
      columns: 2,
      images: [
        { src: img("general-structure.png"), alt: "일반 상품 상세페이지 구성 예시" },
        { src: img("bakery-structure.png"), alt: "베이커리 상세페이지 구성 예시" },
      ],
      caption: "상품 이미지 가이드의 구성 예시",
    },
  ],
};
