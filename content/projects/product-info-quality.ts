import type { Project } from "../types";

// 출처: PPT 3–5번 슬라이드, 이력서 프로젝트 02
const img = (f: string) => `/images/projects/product-info-quality/${f}`;

export const productInfoQuality: Project = {
  id: "p01",
  slug: "product-info-quality",
  title: "상품정보 품질 관리 및 등록 승인",
  summary: "약 2,800개 상품의 정보 누락을 정비하고, 필수자료 제출·MD 승인을 등록 조건으로 전환했습니다.",
  category: "상품정보 품질",
  thumbnail: { src: img("detail-output.png"), alt: "일괄 제작한 상세페이지 결과물" },
  featured: true,
  order: 1,
  visible: true,
  hasDetail: true,
  meta: {
    organization: "엠즈푸드시스템 · 오늘고PLUS",
    role: "MD · 서비스기획",
    status: "등록 승인 단계 반년 이상 운영",
    tools: ["Figma 플러그인", "스프레드시트"],
  },
  cover: { src: img("detail-output.png"), alt: "일괄 제작한 상세페이지 결과물 일부" },
  blocks: [
    { type: "heading", text: "배경 · 문제" },
    {
      type: "paragraph",
      text: "온라인 판매에 필요한 상품정보가 확보되지 않았고, 신규 상품에서도 같은 누락이 반복됐습니다. 기존 상품을 보완하는 업무는 여러 부서를 거쳐야 했습니다.",
    },
    {
      type: "process",
      steps: [
        { title: "상품 정보 요청" },
        { title: "구매팀 자료 확보" },
        { title: "MD 취합" },
        { title: "디자이너 제작 요청" },
        { title: "상세페이지 제작" },
      ],
    },
    {
      type: "table",
      headers: ["구분", "문제", "해결 방향"],
      rows: [
        [
          "A. 기존 상품",
          "구매팀에 분산된 자료를 수취·취합하고, 디자이너에게 상세페이지 제작을 별도로 요청해야 했습니다.",
          "상품정보 구조화 및 상세페이지 제작 공정 개선",
        ],
        [
          "B. 신규 상품",
          "필수 자료 제출을 강제하는 승인체계가 없어, 기존 상품을 보완해도 신규 누락이 반복될 수 있었습니다.",
          "필수자료 제출·MD 승인 절차로 누락 예방",
        ],
      ],
    },

    { type: "heading", text: "등록 승인 정책" },
    {
      type: "paragraph",
      text: "신규 상품 등록 전에 이미지·한글표시사항을 확보하고, 담당 MD 승인 여부를 확인하도록 정책을 변경했습니다. 승인되지 않은 상품은 전사 전산에 등록할 수 없습니다.",
    },
    {
      type: "process",
      steps: [
        { title: "필수정보 제출", text: "이미지 · 한글정보고시" },
        { title: "카테고리 담당 MD 검토", text: "미승인 시 전사 전산 등록 불가" },
        { title: "전사 전산 상품 등록" },
        { title: "온라인팀 노출 작업", text: "별도 진행" },
      ],
    },
    { type: "subheading", text: "승인 우회 사례와 후속 관리" },
    {
      type: "list",
      items: [
        "‘온라인 미판매 상품’으로 등록해 승인 절차를 우회하는 사례가 발생했습니다.",
        "‘온라인 미판매 상품’ 중 온라인 판매 가능 상품을 정기적으로 선별합니다.",
        "실제 온라인 판매 가능 상품은 필수정보를 수취한 뒤 노출 작업을 진행합니다.",
      ],
    },
    { type: "callout", text: "반 년 이상 프로세스를 운영하며 상품 도입 단계의 자료 확보 절차를 개선했습니다." },

    { type: "heading", text: "상세페이지 제작 공정" },
    {
      type: "paragraph",
      text: "구매팀에 분산된 상품정보를 제작용 데이터로 정리하고, 기존 Figma 플러그인을 활용해 상세페이지를 일괄 제작했습니다.",
    },
    {
      type: "process",
      steps: [
        { title: "구매팀 상품정보 수취" },
        { title: "제작용 스프레드시트", text: "원본 이미지는 별도 드라이브" },
        { title: "Figma 플러그인 템플릿 반영" },
        { title: "상세페이지 이미지 출력" },
      ],
    },
    {
      type: "image",
      image: { src: img("production-sheet.png"), alt: "상세페이지 제작용 스프레드시트" },
      caption:
        "메인 이미지 링크와 상세설명을 함께 관리한 실제 시트. 제작용 필드: 상품명·규격·입수·한글표시사항·설명·특징·이미지링크 (상품명에 규격·입수 포함)",
    },
    {
      type: "image",
      image: { src: img("detail-output.png"), alt: "상세페이지 제작 결과물" },
      caption: "실제 제작 결과물 · 일부 확대",
    },

    { type: "heading", text: "결과" },
    {
      type: "stats",
      items: [
        { value: "약 2,800개", label: "상품정보 정비 과제 대상" },
        { value: "약 1,000개", label: "상세페이지 직접 제작·등록" },
        { value: "5분 20개+", label: "템플릿 반영·이미지 출력 속도" },
      ],
      caption: "제작 속도 측정 범위: 템플릿 반영부터 이미지 출력까지. 자료 수취·이미지 업로드 시간 제외",
    },
  ],
};
