import type { Contact } from "./types";

// 전화번호·주소는 사이트에 공개하지 않습니다. 이력서 PDF도 전화번호·주소를 뺀 공개용 버전입니다.
export const contact: Contact = {
  closingTitle: "상품이 등록되고 분류되어, 고객에게 보이기까지의 기준을 설계했습니다.",
  closingText: "상품 운영 현장에서 발견한 문제를 데이터 구조, 등록 정책, 운영 화면의 개선으로 연결했습니다.",
  email: "moon_s971@naver.com",
  links: [],
  resume: { href: "/files/resume.pdf", fileName: "조온슬_이력서.pdf", isSample: false },
};
