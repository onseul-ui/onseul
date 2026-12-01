import type { Project } from "../types";

// 출처: PPT 6–12번 슬라이드 (발표자 노트의 범위 단서 반영), 상품 수·대분류는 아카이브 A-33 최신값 (사용자 확인)
const img = (f: string) => `/images/projects/category-structure/${f}`;

export const categoryStructure: Project = {
  id: "p02",
  slug: "category-structure",
  title: "기준·가상 카테고리 구조 개편",
  summary: "상품 관리 기준과 고객 전시 기준을 분리해, 동일 상품을 여러 구매 목적별 경로에 진열하는 구조를 설계했습니다.",
  category: "카탈로그 구조",
  thumbnail: { src: img("admin-category.png"), alt: "카테고리 관리 어드민 화면" },
  featured: true,
  order: 2,
  visible: true,
  hasDetail: true,
  meta: {
    organization: "엠즈푸드시스템 · 오늘고PLUS",
    role: "서비스기획",
    status: "설계·QA 완료 · 서비스 배포 대기",
  },
  cover: { src: img("admin-category.png"), alt: "카테고리 관리 어드민 화면 (마스킹)" },
  blocks: [
    { type: "heading", text: "배경 · 문제" },
    {
      type: "paragraph",
      text: "카페와 베이커리 고객은 같은 재료를 서로 다른 목적으로 찾지만, 기존 상품은 하나의 카테고리에만 연결할 수 있었습니다. 예를 들어 우유는 카페에게는 라떼 재료, 베이커리에게는 베이킹 재료이자 음료입니다.",
    },
    {
      type: "list",
      items: [
        "상품 하나 → 카테고리 하나 (복수 연결 불가)",
        "카테고리 관련 고객 문의 반복",
        "다른 분류에 노출하려면 별도 기획전 진열 필요",
      ],
    },
    { type: "subheading", text: "설계 제약" },
    {
      type: "paragraph",
      text: "오늘고PLUS만을 위해 전사 유통관리 기본 분류를 변경할 수 없었고, 기본 매출 집계 기준도 유지해야 했습니다.",
    },
    {
      type: "callout",
      text: "기준 카테고리는 관리·매출 집계 기준으로 유지하고, 고객 탐색을 위한 가상카테고리를 별도로 설계했습니다.",
    },

    { type: "heading", text: "구조 설계" },
    {
      type: "table",
      headers: ["구분", "기준 카테고리", "가상 카테고리"],
      rows: [
        ["연결 수", "상품당 1개", "복수 연결 가능"],
        ["역할", "관리 · 등록 · 기본 매출 집계", "고객 탐색 · 구매 목적별 노출 · 진열"],
        ["노출 관리", "—", "기준 카테고리와 별도로 노출 관리"],
      ],
      caption: "동일 상품 원본을 유지하면서 여러 탐색 경로에 진열",
    },
    { type: "subheading", text: "4,688개 상품의 기준 분류와 추가 진열 경로 검토" },
    {
      type: "paragraph",
      text: "고객이 찾는 방식대로 대분류를 9개에서 약 19개로 재설계하고, 4,688개 상품의 기준 소속과 가상 진열 경로를 상품별로 검토했습니다. 상품 속성과 구매 목적을 구분해 모호한 분류의 판단 기준을 정리했습니다.",
    },
    {
      type: "process",
      steps: [
        { title: "실제 상품", text: "검토 대상 SKU · 상품별 개별 판단" },
        { title: "상품 속성", text: "상품 자체의 분류 근거" },
        { title: "기준 카테고리", text: "고유속성 기준 소속 · 등록·기본 매출 집계" },
        { title: "추가 가상 진열", text: "구매·사용 목적별 진열" },
      ],
    },
    {
      type: "table",
      headers: ["예시", "상품 속성", "기준 카테고리", "추가 가상 진열"],
      rows: [["우유", "카페·베이커리가 함께 쓰는 재료", "카페재료", "라떼 재료 · 베이킹 재료 · 음료"]],
    },

    { type: "heading", text: "연결 · 삭제 정책" },
    {
      type: "paragraph",
      text: "가상카테고리를 운영하더라도 상품 원본과 기준 카테고리의 관계가 영향을 받지 않도록 제한 조건을 설계했습니다.",
    },
    {
      type: "table",
      headers: ["상황", "정책", "보호 대상"],
      rows: [
        ["가상카테고리 연결", "기준 카테고리 1개에 먼저 연결해야 가상카테고리에 추가 연결 가능", "기본 소속 · 매출 집계 기준"],
        ["CASE A · 상품이 연결된 기준 카테고리 삭제", "삭제 제한", "상품의 기본 분류 관계"],
        ["CASE B · 상품이 연결된 가상카테고리 삭제", "가상 분류만 삭제", "상품 원본 데이터 · 기준 분류 관계"],
      ],
    },

    { type: "heading", text: "어드민 · 고객 화면" },
    {
      type: "paragraph",
      text: "운영자가 분류 구조와 상품 연결, 전시 조건을 직접 변경할 수 있도록 관리자 기능을 기획했습니다.",
    },
    {
      type: "process",
      steps: [
        { title: "① 분류 구조 관리", text: "기준·가상 유형, 대·중·소 계층 생성, 위치·순서·노출 관리" },
        { title: "② 상품 연결 관리", text: "상품추가 · 진열제외 · 분류수정, 연결 삭제 정책 반영" },
        { title: "③ 노출 · 진열 관리", text: "카테고리·하위분류·상품 노출, 분류별 상품 진열" },
      ],
    },
    {
      type: "image",
      image: { src: img("admin-category.png"), alt: "카테고리 관리 어드민 화면" },
      caption: "카테고리 관리 화면 (마스킹). 상단 저장은 대·중·소 트리와 순서·위치 확정, 하단 저장은 선택 카테고리의 상세·노출·공개·진열 설정 저장",
    },
    {
      type: "gallery",
      columns: 2,
      images: [
        { src: img("admin-virtual-display.png"), alt: "운영자 가상카테고리 진열관리 화면" },
        { src: img("app-category.png"), alt: "고객 앱 대·중·소분류 탐색 화면" },
      ],
      caption: "운영자가 설정한 분류 정책(왼쪽)을 고객은 앱의 탐색 구조(오른쪽)로 이용합니다.",
    },

    { type: "heading", text: "동적 화면 배열 정책" },
    {
      type: "paragraph",
      text: "중분류 개수·콘텐츠 높이·빈 공간에 따라 대분류가 자동 배치되도록 프론트 전시 규칙을 설계했습니다. 전체 6칸 중 대분류는 최대 4칸을 차지합니다.",
    },
    {
      type: "table",
      headers: ["중분류 개수", "1개", "2개", "3~6개", "7개 이상"],
      rows: [["대분류 폭", "1칸", "2칸", "3칸", "4칸"]],
    },
    {
      type: "list",
      items: [
        "어드민 노출순으로 처리하고 정해진 폭을 유지",
        "가장 위쪽 우선, 같은 높이에서는 왼쪽 우선",
        "새 줄보다 기존 사이 빈 공간을 우선 활용",
        "폭을 충족하면 높이와 무관하게 그 위치부터 아래로 배치",
        "각 대분류는 독립 영역이며 높이를 통일하지 않음",
      ],
    },
    {
      type: "compare",
      before: { src: img("layout-before.png"), alt: "배치 시뮬레이션 변경 전", label: "변경 전 · B 중분류 2개 → 2칸" },
      after: { src: img("layout-after.png"), alt: "배치 시뮬레이션 중분류 추가 후", label: "추가 후 · B 중분류 7개 → 4칸" },
      caption: "기획 정책 검증용 배치 시뮬레이션",
      stack: true,
      aspect: "3 / 1",
    },
    {
      type: "callout",
      text: "운영자가 카테고리 위치를 개별 설정하지 않아도 콘텐츠 변화에 맞춰 화면이 자동 구성되도록 설계했습니다.",
    },

    { type: "heading", text: "현재 상태" },
    {
      type: "list",
      items: [
        "정책·화면 설계 및 QA 완료, 서비스 배포 대기",
        "후속 범위: 가상카테고리 매출 대시보드 개발 예정, 전시 경로별 매출 집계 정책 기획",
      ],
    },
  ],
};
