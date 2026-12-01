import type { Project } from "../types";

// 출처: PPT 28–29번 슬라이드, 아카이브 A-18 (배경)
const img = (f: string) => `/images/projects/parcel-delivery-policy/${f}`;

export const parcelDeliveryPolicy: Project = {
  id: "a01",
  slug: "parcel-delivery-policy",
  title: "최소주문금액 미달 주문의 택배 전환 정책",
  summary: "최소주문금액에 미달한 주문을 택배로 전환하는 주문 경로와 배송비·마감·변경 조건을 설계했습니다.",
  category: "주문 · 배송 정책",
  thumbnail: { src: img("delivery-choice.png"), alt: "배송 방법 선택 팝업" },
  featured: false,
  order: 6,
  visible: true,
  hasDetail: true,
  meta: { organization: "엠즈푸드시스템 · 오늘고PLUS", role: "서비스기획" },
  blocks: [
    { type: "heading", text: "배경" },
    {
      type: "paragraph",
      text: "고객 여정에서 첫 구매의 가장 큰 장벽은 최소주문금액(10만~15만원)이었습니다. CRM 메시지만으로는 진입장벽이 해결되지 않아, 소량 주문이 가능한 택배 배송 경로를 추가했습니다.",
    },

    { type: "heading", text: "주문 경로" },
    {
      type: "paragraph",
      text: "기존 배송의 최소주문금액에 미달해 주문을 완료할 수 없던 고객에게, 상품별 배송 제한을 고려한 택배 주문 경로를 추가했습니다.",
    },
    {
      type: "table",
      headers: ["최소주문금액", "경로"],
      rows: [
        ["충족", "오늘고배송 (직배송)"],
        ["미충족", "택배배송 선택 모달 → 택배 주문서, 또는 ‘더 담으러 가기’"],
      ],
    },
    {
      type: "image",
      image: { src: img("delivery-choice.png"), alt: "배송 방법 선택 팝업" },
      caption: "배송 방법 선택 팝업. 화면의 금액은 예시이며, 고객·매장별 최소주문금액은 다를 수 있습니다.",
    },
    { type: "subheading", text: "택배 주문 제한 상품" },
    {
      type: "list",
      items: [
        "크레이트 관리 상품 · 신선식품 · 업체발송 · 일배상품",
        "상품 1개 기준 20kg 초과 (분할 발송 불가)",
        "상품별 주문불가 표시 (가이드상 예정)",
      ],
    },

    { type: "heading", text: "비용 · 마감 · 변경 조건" },
    {
      type: "table",
      headers: ["VAT 포함 주문금액", "주문 1건 기본 배송비"],
      rows: [
        ["35,000원 미만", "5,000원"],
        ["35,000원 이상 ~ 50,000원 미만", "4,000원"],
        ["50,000원 이상 ~ 고객별 최소주문금액 미만", "3,000원"],
      ],
      caption: "별도 비용: 냉장·냉동 포함 주문 포장비 +2,000원, 도서산간(우편번호 기준) +5,000원",
    },
    {
      type: "table",
      headers: ["구분", "조건"],
      rows: [
        ["마감 · 출고", "택배 주문 마감 14시, 월요일 납품일자 주문은 토요일 14시 마감"],
        ["배송 안내 · 주문 단위", "2~3 영업일 내 배송, 납품일자당 1건 · 합배송 불가"],
        ["추가 상품 주문", "마감 전 취소 후 재주문"],
        ["취소 · 변경", "14시 전 부분취소 시 남은 금액으로 배송비 재계산, 마감 후 취소·변경 불가"],
      ],
    },
    {
      type: "callout",
      text: "기존 전사 프로세스와 충돌하지 않도록 정책을 세우고, 물류 비용에 따른 배송비 구간을 산정했습니다.",
    },
  ],
};
