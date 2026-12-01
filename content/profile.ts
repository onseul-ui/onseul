import type { Profile } from "./types";

// [임시 데이터] PPT 반영 시 실제 정보로 교체합니다.
export const profile: Profile = {
  name: "이름 입력 예정",
  nameEn: "NAME",
  role: "직무명 입력 예정",
  headline: "포지셔닝 문장이 들어갈 자리입니다. 한두 줄의 핵심 메시지로 교체됩니다.",
  greeting: "안녕하세요, 이름 입력 예정입니다.",
  intro:
    "자기소개 1~2줄이 들어갈 자리입니다. 어떤 일을 해 왔고 어떤 방향으로 확장하려는지 요약합니다. (임시 문구)",
  photo: { alt: "프로필 사진", placeholder: "PHOTO" },
  siteDescription: "이직용 포트폴리오 사이트 (임시 콘텐츠 — 실제 내용 반영 예정)",
};
