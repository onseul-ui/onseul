import type { Project } from "../types";

// 출처: PPT 18–21번 슬라이드 (발표자 노트: 약 4,500개는 운영 대상이며 전량 정제 완료 수량이 아님)
const img = (f: string) => `/images/projects/unit-price/${f}`;

export const unitPrice: Project = {
  id: "p04",
  slug: "unit-price",
  title: "규격·단위 데이터 및 단위당 가격 표시",
  summary: "상품 속성별 비교 기준을 정하고 규격 데이터를 검수해, 상품 상세에 단위당 가격을 표시했습니다.",
  category: "상품정보 품질",
  thumbnail: { src: img("product-detail.png"), alt: "개당 가격을 병기한 상품 상세 화면" },
  featured: true,
  order: 4,
  visible: true,
  hasDetail: true,
  meta: {
    organization: "엠즈푸드시스템 · 오늘고PLUS",
    role: "서비스기획",
    status: "2026년 7월 배포",
  },
  cover: { src: img("product-detail.png"), alt: "상품 상세 단위당 가격 표시 설계" },
  blocks: [
    { type: "heading", text: "배경 · 문제" },
    {
      type: "paragraph",
      text: "포장 판매가만으로는 상품의 실제 비교 단가를 파악하기 어려웠고, 상품 속성에 따라 필요한 규격 데이터도 달랐습니다.",
    },
    {
      type: "table",
      headers: ["상품 유형", "비교 기준", "이유"],
      rows: [
        ["우유 · 액상 베이스", "용량 → mL", "사용하는 용량을 기준으로 가격을 비교합니다."],
        ["버터 · 점도가 높은 베이스", "중량 → g", "무게를 기준으로 사용하는 재료는 중량 정보가 적합합니다."],
        ["케이크 · 개별 베이커리", "입수 → 개", "케이크 5개입은 포장 전체 가격보다 1개당 가격이 구매 판단에 유용합니다."],
      ],
    },
    {
      type: "list",
      items: [
        "상품마다 규격·입수·용량·중량에 서로 다른 단위를 사용했습니다.",
        "기존 상품정보의 일부 규격값이 부정확하거나 단위가 일치하지 않았습니다.",
        "그래서 비교 기준을 적용하기 전에 입수·용량·중량 데이터를 직접 검수·정제했습니다.",
      ],
    },

    { type: "heading", text: "단위가격 정책" },
    {
      type: "paragraph",
      text: "기존 유통관리 시스템의 단위정보를 재사용할 수 있는 상품과 별도 규격 정제가 필요한 상품을 구분했습니다. 수불단위는 상품 입출고·재고 관리에 사용하는 수량 단위 또는 기준입니다.",
    },
    {
      type: "process",
      steps: [
        { title: "STEP 1 · 비교 기준 선정", text: "입수→개 · 용량→mL · 중량→g (상품 특성·사용 목적 기준)" },
        { title: "STEP 2 · 기존 데이터 활용 판단", text: "기존 수불관리 데이터 활용 가능 여부" },
        { title: "상품 상세 단위당 가격 표시", text: "두 경로의 공통 목적" },
      ],
    },
    {
      type: "table",
      headers: ["판단", "조건", "처리"],
      rows: [
        ["YES · 기존 데이터 활용", "기존 전산이 필요한 단위정보를 이미 관리", "‘수불단위 동일’ 설정으로 기존 데이터 활용, 동일 규격 중복입력을 줄이도록 설계"],
        ["NO · 데이터 보완", "기존 단위가 비교 기준과 다르거나 정보 부족", "입수·용량·중량값 직접 검수·정제, 필요한 단위 별도 설정"],
      ],
    },
    {
      type: "image",
      image: { src: img("unit-setting.png"), alt: "단위가격 사용 · 수불단위 동일 어드민 설정" },
      caption: "단위가격 사용: 기능 적용 상품 설정 / 수불단위 동일: 기존 수불관리 데이터 활용 가능 상품 구분",
    },

    { type: "heading", text: "구현 범위 조정" },
    {
      type: "table",
      headers: ["초기 검토안", "최종 적용"],
      rows: [["고객이 직접 사용하는 단가 계산기", "상품 상세의 단위당 가격 표시"]],
      caption: "개발 공수 안에서 상품 비교 목적을 유지하도록 구현 범위를 조정했습니다.",
    },
    {
      type: "process",
      steps: [
        { title: "규격 데이터 검수", text: "입수·용량·중량의 상이한 단위와 부정확한 값 정제" },
        { title: "표시 기준 설정", text: "상품별 비교 기준 선정, 단위 세팅 관리" },
        { title: "고객 화면 UI 기획", text: "상품 상세 단위당 가격 표시 정책과 UI" },
      ],
    },
    {
      type: "image",
      image: { src: img("product-detail.png"), alt: "규격·입수와 개당 가격을 함께 보여주는 상품 상세" },
      caption: "① 상품명에서 포장 구성(104g · 12개입) ② 판매가 아래 개당 가격 병기 (기획 시안의 예시 가격) ③ 상품정보에서 규격(12ea/box) 확인",
    },

    { type: "heading", text: "결과" },
    {
      type: "stats",
      items: [
        { value: "2026.07", label: "단위당 가격 기능 배포" },
        { value: "약 4,500개", label: "단위 세팅 운영 대상 상품" },
      ],
      caption: "약 4,500개는 단위 세팅 운영 대상이며, 전량 정제 완료 수량은 아닙니다.",
    },
  ],
};
