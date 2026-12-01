import type { Project } from "../types";

// 출처: PPT 30번 슬라이드, 아카이브 A-36, 이력서 프로젝트 01 (증감률은 사용자 확인에 따라 이력서 값 사용)
export const bakeryPriceAdjustment: Project = {
  id: "a02",
  slug: "bakery-price-adjustment",
  title: "109개 베이커리 상품의 판매가 조정과 판매 변화",
  summary: "경쟁사 가격·판매 부진·마진을 검토해 상시 판매가를 조정하고, 시행 전후 구매 점포 수·판매수량·매출 변화를 분석했습니다.",
  category: "MD · 가격 전략",
  thumbnail: { alt: "판매가 조정 결과", display: "+34.9%" },
  featured: false,
  order: 7,
  visible: true,
  hasDetail: true,
  meta: {
    organization: "엠즈푸드시스템 · 오늘고PLUS",
    role: "MD",
    period: "2026년 8월 시행",
  },
  blocks: [
    { type: "heading", text: "판단" },
    {
      type: "paragraph",
      text: "완제 베이커리 109개 품목을 대상으로 경쟁사 가격, 판매 부진, 과도한 마진을 근거로 상시 판매가를 조정했습니다. 전체가 아닌 효과가 클 품목만 골라 조정했습니다.",
    },
    {
      type: "list",
      items: ["판단 근거: 경쟁사 가격 · 판매 부진 · 과도한 마진", "대상: 완제 베이커리 109개 품목", "시행: 2026년 8월"],
    },

    { type: "heading", text: "시행 전후 변화" },
    {
      type: "stats",
      items: [
        { value: "+27.9%", label: "구매 점포 수 180곳 → 230곳" },
        { value: "+34.9%", label: "판매수량 1,231개 → 1,661개" },
        { value: "+10.4%", label: "매출 1,798만 원 → 1,984만 원" },
      ],
      caption: "2026년 4~7월 월평균 대비 8~10월 월평균 증감률입니다. 표시한 월평균은 반올림 값이라 증감률과 소수점 차이가 있을 수 있습니다. 가격 조정 전후의 관측 결과이며, 가격 변경만의 효과로 단정하지 않습니다.",
    },
    {
      type: "chart",
      title: "구매 점포 수 (월평균)",
      unit: "곳",
      data: [
        { label: "4~7월", value: 180 },
        { label: "8~10월", value: 230 },
      ],
    },
    { type: "subheading", text: "마진과 이익" },
    {
      type: "paragraph",
      text: "매출이익률은 1.4%p 낮아졌지만 매출이익 총액은 23% 증가했습니다. 마진을 조금 내주고 이익 총액을 키우는 판단이었습니다.",
    },
  ],
};
