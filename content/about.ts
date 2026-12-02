import type { About } from "./types";

// 출처: 이력서(공개용 최신본) 소개·핵심역량, PPT 2번 슬라이드(수행 방식·도구)
export const about: About = {
  careerSummary: "온라인 MD로 시작해 서비스기획까지 — B2B 식자재 커머스 오늘고PLUS",
  paragraphs: [
    "B2B 카페·베이커리 식자재 플랫폼에서 온라인 MD로 시작해, 외부 개발사와 직접 협업하며 요구사항 정의부터 화면 설계, QA, 운영까지 수행했습니다. UX/UI 기획·서비스 정책·운영 어드민이 그 범위였습니다.",
    "판가와 마진을 다루며 고객이 어디서 구매를 멈추는지 봤고, 그 문제를 상품 정보와 가격뿐 아니라 가입·결제·재고·카테고리 구조를 바꿔서 풀었습니다.",
  ],
  process: "요구사항 정의 → 정책·화면 설계 → 개발 협의 → QA·운영",
  tools: ["Figma", "SQL (사내 DB 직접 쿼리)", "GA4", "Excel", "Notion", "사방넷", "Claude"],
  expertise: [
    {
      id: "exp-price",
      title: "판가 · 마진 설계",
      description: "경쟁 상품 규격·입수·가격과 공급가·VAT·쿠폰을 반영해 판매가와 마진을 직접 산정합니다.",
      relatedProjects: ["bakery-price-adjustment"],
    },
    {
      id: "exp-policy",
      title: "서비스 정책 · 화면 기획",
      description:
        "요구사항 정의부터 정책·화면 설계, 개발사 협의, QA·배포까지 수행합니다. (가입·결제·쿠폰·재고·어드민)",
      relatedProjects: ["admin-system", "category-structure", "unit-price", "parcel-delivery-policy"],
    },
    {
      id: "exp-sql",
      title: "SQL 데이터 분석",
      description: "사내 DB에서 직접 쿼리를 짜서 매출 분석, 고객 퍼널 분석, CRM 세그먼트 추출을 합니다.",
      relatedProjects: [],
    },
    {
      id: "exp-automation",
      title: "AI 업무 자동화",
      description: "Claude·VBA·피그마 연동으로 상품 등록·상세페이지 제작 도구를 만들어 팀에 배포했습니다.",
      relatedProjects: ["product-info-quality"],
    },
  ],
};
