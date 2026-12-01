import type { Project } from "../types";

// 출처: PPT 33번 슬라이드
export const productNamingStandard: Project = {
  id: "a05",
  slug: "product-naming-standard",
  title: "유사 상품 식별을 위한 상품명·규격 표준화",
  summary: "브랜드·규격·입수에 따라 달라지는 상품을 구분할 수 있도록 상품명 구성과 표기 기준을 일관되게 적용했습니다.",
  category: "상품정보 품질",
  thumbnail: { alt: "상품명 표준 구성", display: "브랜드 + 상품명 + 규격 + 입수" },
  featured: false,
  order: 10,
  visible: true,
  hasDetail: true,
  meta: { organization: "엠즈푸드시스템 · 오늘고PLUS", role: "MD" },
  blocks: [
    { type: "heading", text: "상품명 기본 구성" },
    {
      type: "process",
      steps: [{ title: "브랜드명" }, { title: "상품명" }, { title: "중량 · 용량" }, { title: "입수" }],
    },
    {
      type: "list",
      items: ["필요하면 기타 식별 정보를 추가합니다.", "대표 브랜드가 없거나 브랜드 표기가 불필요하면 브랜드명을 생략합니다."],
    },
    { type: "heading", text: "규격 · 단위 표기 기준" },
    {
      type: "table",
      headers: ["구분", "표기", "예시", "규칙"],
      rows: [
        ["중량", "kg", "2kg", "kg는 소문자"],
        ["용량", "L / mL", "1L / 500mL", "L은 대문자 · ml 대신 mL"],
        ["입수", "N개입", "10개입 · 10개입 1박스", "최대한 N개입으로 통일 · 1개는 입수 생략"],
      ],
    },
    { type: "heading", text: "상품군별 추가 식별 속성" },
    {
      type: "table",
      headers: ["상품군", "식별 속성"],
      rows: [
        ["일반 상품", "브랜드 · 상품명 · 규격 · 입수"],
        ["청과류", "원산지 등 추가 식별정보 (원산지 필수)"],
        ["포장재", "형태 · 사이즈 · 색상 · 입수 등 상품군별 구분 속성 (예: 100개입 5팩)"],
      ],
    },
  ],
};
