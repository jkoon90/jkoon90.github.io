export interface Project {
  id: string;
  title: string;
  description: string;
  href?: string;
}

export interface Work {
  id: string;
  company: string;
  companyUrl?: string;
  role: string;
  period: string;
}

export const projects: Project[] = [
  {
    id: "cryptoquant-mcp",
    title: "cryptoquant-mcp",
    description:
      "온체인·마켓·리서치 데이터를 Claude, ChatGPT, Cursor에서 쓸 수 있게 하는 MCP 서버. 공식 MCP Registry 등재.",
    href: "https://github.com/CryptoQuantOfficial/cryptoquant-mcp",
  },
  {
    id: "llm-streaming",
    title: "LLM 스트리밍 UI 인프라",
    description:
      "타입 안전한 SSE 이벤트 파이프라인과, 토큰 스트림에서 인라인 인용을 추출하는 상태 머신 파서.",
  },
  {
    id: "sdd-workflow",
    title: "AI 네이티브 개발 워크플로우",
    description:
      "Spec-Driven Development 기반 Claude Code 스킬 패키지. 비개발자를 포함한 팀 전체에 도입.",
  },
];

export const work: Work[] = [
  {
    id: "cryptoquant",
    company: "CryptoQuant",
    companyUrl: "https://cryptoquant.com",
    role: "Frontend Engineer",
    // TODO: 입사 연도 채워 넣기 (예: "2021 – 현재")
    period: "재직 중",
  },
  // TODO: 이전 경력 추가
];
