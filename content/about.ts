import type { About } from "./types";

// [임시 데이터] PPT 반영 시 실제 정보로 교체합니다.
export const about: About = {
  paragraphs: [
    "소개 문단 1이 들어갈 자리입니다. 지금까지의 커리어 맥락과 일하는 방식을 3~4줄로 설명합니다. (임시 문구)",
    "소개 문단 2가 들어갈 자리입니다. 앞으로 확장하려는 역할과 그 이유를 설명합니다. (임시 문구)",
  ],
  careerSummary: "경력 요약 한 줄 입력 예정 (예: 직무 · 연차 · 주요 분야)",
  expertise: [
    {
      id: "exp-01",
      title: "역량 01 입력 예정",
      description: "역량 설명 1~2문장이 들어갈 자리입니다. 관련 프로젝트로 근거를 연결합니다.",
      relatedProjects: ["project-01", "project-04"],
    },
    {
      id: "exp-02",
      title: "역량 02 입력 예정",
      description: "역량 설명 1~2문장이 들어갈 자리입니다. 관련 프로젝트로 근거를 연결합니다.",
      relatedProjects: ["project-02"],
    },
    {
      id: "exp-03",
      title: "역량 03 입력 예정",
      description: "역량 설명 1~2문장이 들어갈 자리입니다. 관련 프로젝트로 근거를 연결합니다.",
      relatedProjects: ["project-03", "project-05"],
    },
    {
      id: "exp-04",
      title: "역량 04 입력 예정",
      description: "역량 설명 1~2문장이 들어갈 자리입니다. 관련 프로젝트로 근거를 연결합니다.",
      relatedProjects: ["project-01"],
    },
  ],
};
