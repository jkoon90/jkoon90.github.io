export const site = {
  url: "https://jkoon90.github.io",
  name: "배준경",
  nameEn: "Junkyung Bae",
  title: "배준경 | Frontend Engineer",
  description:
    "LLM 출력과 프로덕션 UI가 만나는 지점에서 일하는 프론트엔드 엔지니어 배준경의 포트폴리오와 기술 블로그",
  blogTitle: "배준경 기술 블로그",
  blogDescription:
    "LLM 스트리밍 UI, MCP·에이전트 툴링, AI 네이티브 개발 워크플로우, 프로덕션 프론트엔드에 대한 기록",
  locale: "ko_KR",
  github: "https://github.com/jkoon90",
  // TODO: 이메일 채워 넣기
  email: "",
  linkedin: "https://www.linkedin.com/in/junkyung-bae-73036a96/",
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}
