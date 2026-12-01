export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://example.github.io").replace(/\/$/, "");

/** public/ 폴더 파일 경로에 basePath를 붙입니다. (next/link는 자동 처리되므로 불필요) */
export function asset(path?: string): string | undefined {
  if (!path) return undefined;
  if (/^(https?:)?\/\//.test(path) || path.startsWith("mailto:")) return path;
  return `${BASE_PATH}${path.startsWith("/") ? "" : "/"}${path}`;
}

export const NAV_ITEMS = [
  { id: "about", label: "ABOUT" },
  { id: "work", label: "WORK" },
  { id: "career", label: "CAREER" },
  { id: "contact", label: "CONTACT" },
] as const;
