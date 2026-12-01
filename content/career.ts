import type { CareerItem } from "./types";

// [임시 데이터] 최신 경력이 위로 오도록 작성합니다.
export const career: CareerItem[] = [
  {
    id: "career-01",
    period: "YYYY.MM — 현재",
    company: "회사명 입력 예정 (01)",
    role: "직무 · 직급 입력 예정",
    highlights: [
      "주요 업무 1 입력 예정",
      "주요 업무 2 입력 예정",
      "주요 업무 3 입력 예정",
    ],
  },
  {
    id: "career-02",
    period: "YYYY.MM — YYYY.MM",
    company: "회사명 입력 예정 (02)",
    role: "직무 · 직급 입력 예정",
    highlights: ["주요 업무 1 입력 예정", "주요 업무 2 입력 예정"],
  },
  {
    id: "career-03",
    period: "YYYY.MM — YYYY.MM",
    company: "회사명 입력 예정 (03)",
    role: "직무 · 직급 입력 예정",
    highlights: ["주요 업무 1 입력 예정", "주요 업무 2 입력 예정"],
  },
];
