import type { About } from "./types";

// 출처: 이력서 소개·핵심역량, PPT 2번 슬라이드(수행 방식·도구)
export const about: About = {
  careerSummary: "온라인 MD로 시작해 서비스기획까지 — B2B 식자재 커머스 오늘고PLUS",
  paragraphs: [
    "B2B 카페·베이커리 식자재 플랫폼에서 온라인 MD로 시작해, 서비스기획자 없이 외부 개발사와 일하며 UX/UI 기획·서비스 정책·운영 어드민까지 맡았습니다.",
    "판가와 마진을 다루며 고객이 어디서 구매를 멈추는지 봤고, 그 문제를 상품 정보와 가격뿐 아니라 가입·결제·재고·카테고리 구조를 바꿔서 풀었습니다.",
  ],
  process: "요구사항 정의 → 정책·화면 설계 → 개발 협의 → QA·운영",
  tools: ["Figma", "SQL", "GA4", "Excel", "Notion", "사방넷"],
  expertise: [
    {
      id: "exp-price",
      title: "카테고리 성장 · 가격 전략",
      description:
        "경쟁 상품 규격·입수·가격과 공급가·VAT·쿠폰을 반영한 판가 재설정, 요일별 데이터 기반 프로모션.",
      relatedProjects: ["bakery-price-adjustment"],
    },
    {
      id: "exp-journey",
      title: "고객 여정 개선",
      description: "회원가입·첫 구매 여정 재설계, 챗봇·FAQ·정책 안내, GA4 이벤트 정의.",
      relatedProjects: ["parcel-delivery-policy"],
    },
    {
      id: "exp-policy",
      title: "서비스 정책 · 어드민 기획",
      description:
        "카드결제·쿠폰·재고 초과 주문 방지·품절·운영 어드민. 일부 기능은 그룹 프랜차이즈 서비스로 이식.",
      relatedProjects: ["admin-system", "external-mall-fulfillment"],
    },
    {
      id: "exp-data",
      title: "상품 데이터 구조화",
      description: "기준·가상 카테고리 구조, 규격·단위당 단가, 상세페이지 자동화(5분에 20개 이상).",
      relatedProjects: ["category-structure", "unit-price", "product-info-quality"],
    },
  ],
};
