import type { Project } from "../types";

// 출처: PPT 31번 슬라이드
const img = (f: string) => `/images/projects/pre-listing-quality-check/${f}`;

export const preListingQualityCheck: Project = {
  id: "a03",
  slug: "pre-listing-quality-check",
  title: "온라인 상품정보의 등록 전 품질 검수 기준",
  summary: "온라인 판매 전 이미지의 적합성과 필수 표시정보의 정확성을 확인하는 검수 기준을 정리했습니다.",
  category: "상품정보 품질",
  thumbnail: { src: img("thumb-good.png"), alt: "가이드에 적합한 썸네일 예시" },
  featured: false,
  order: 8,
  visible: true,
  hasDetail: true,
  meta: { organization: "엠즈푸드시스템 · 오늘고PLUS", role: "MD" },
  blocks: [
    { type: "heading", text: "검수 기준" },
    {
      type: "table",
      headers: ["항목", "검수 기준"],
      rows: [
        ["① 썸네일", "1:1 · 최소 600×600px, 워터마크 없음, 식별 가능 · 잘림·왜곡 없음"],
        ["② 상세 이미지", "실물 내용·특징·활용정보와 실제 상품 일치, 무관한 연출·타상품 사진 제외"],
        ["③ 한글표시사항", "실제 상품 일치, 해상도·텍스트 식별·잘림·왜곡 확인, 불필요한 유통기한·소비기한 날짜 제거"],
      ],
    },
    {
      type: "compare",
      before: { src: img("thumb-bad.png"), alt: "부적합 썸네일 예시", label: "부적합 · 상품 일부가 잘려 전체 식별이 어려움" },
      after: { src: img("thumb-good.png"), alt: "적합 썸네일 예시", label: "적합 · 단면과 색감으로 특징이 잘 보임" },
      caption: "상품 이미지 가이드의 썸네일 적합 · 부적합 사례",
    },
    {
      type: "callout",
      text: "운영자 검수 기준은 필수자료 제출 · MD 승인 정책(상품정보 품질 관리 프로젝트)과 연결됩니다.",
    },
  ],
};
