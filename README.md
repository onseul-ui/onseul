# 포트폴리오 웹사이트

이직용 포트폴리오. 메인 원페이지 + 프로젝트별 상세 페이지(하이브리드형).
현재 모든 콘텐츠는 **임시 데이터**입니다. 실제 내용은 PPT 반영 시 교체합니다.

## 실행

```bash
npm install
npm run dev      # 개발 서버 http://localhost:3000
npm run build    # 정적 사이트 생성 → out/
```

## 콘텐츠 수정 위치

화면 코드를 건드리지 않고 `content/` 폴더만 수정하면 됩니다.

| 파일 | 내용 |
|---|---|
| `content/profile.ts` | 이름, 헤드라인, 인사, 소개, 프로필 사진 |
| `content/about.ts` | 소개 문단, 경력 요약, 핵심 역량 카드 |
| `content/career.ts` | 경력 타임라인 |
| `content/contact.ts` | 마무리 문장, 이메일, 외부 링크, 이력서 파일 |
| `content/projects/*.ts` | 프로젝트별 데이터와 상세 본문 |
| `content/projects/index.ts` | 프로젝트 목록 등록 |
| `public/images/` | 이미지 파일 (예: `/images/project-01/cover.png`) |
| `public/files/` | 이력서 PDF |

### 프로젝트 주요 설정
- `featured`: true → Selected Work, false → More Work
- `order`: 표시 순서 (상세 하단 '다른 프로젝트'도 이 순서를 따름)
- `visible`: false → 사이트에서 숨김
- `hasDetail`: false → 상세 페이지 없이 목록에만 표시
- `noindex`: true → 검색엔진 노출 제외
- 이미지 `src`를 비우면 "이미지 준비 중" 자리 표시가 나옵니다.

### 상세 본문 블록
`heading`(목차에 표시) · `subheading` · `paragraph` · `list` · `image` · `gallery` · `compare`(전후 비교) · `table` · `chart`(막대) · `stats`(숫자 강조) · `quote` · `callout` · `process`
→ 모든 블록 사용 예시는 `content/projects/project-01.ts`

## 배포 (GitHub Pages)
`main` 브랜치에 push하면 `.github/workflows/deploy.yml`이 자동 빌드·배포합니다.
저장소 Settings → Pages → Source를 **GitHub Actions**로 설정해야 합니다.

## 기획 문서
- `docs/site-decisions.md` 결정 기록
- `docs/site-design.md` 최종 설계안
- `docs/references.md` 디자인 레퍼런스
