import type { Contact } from "./types";

// [임시 데이터] 전화번호는 사이트에 공개하지 않고 이력서 PDF에만 기재합니다.
export const contact: Contact = {
  closingTitle: "마무리 문장 입력 예정",
  closingText: "연락을 유도하는 한두 줄이 들어갈 자리입니다. (임시 문구)",
  email: "email@example.com",
  links: [],
  resume: { href: "/files/resume-sample.pdf", fileName: "resume-sample.pdf", isSample: true },
};
