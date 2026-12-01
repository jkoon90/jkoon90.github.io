export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  gradient: string;
  href?: string;
}

export interface Experience {
  id: string;
  title: string;
  period: string;
  description: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export const projects: Project[] = [
  {
    id: "cryptoquant-mcp",
    title: "cryptoquant-mcp",
    description:
      "CryptoQuant의 온체인·마켓·리서치 데이터를 Claude, ChatGPT, Cursor, VS Code에서 쓸 수 있게 하는 MCP 서버 패키지. OAuth 원격 서버, stdio 프록시, Agent Plugins 매니페스트와 지표 라우팅 스킬로 구성. 공식 MCP Registry 등재.",
    tags: ["TypeScript", "MCP", "Vitest"],
    gradient: "from-[#6c63ff] to-[#00d4aa]",
    href: "https://github.com/CryptoQuantOfficial/cryptoquant-mcp",
  },
  {
    id: "llm-streaming",
    title: "LLM 스트리밍 UI 인프라",
    description:
      "thinking / content / follow_up 이벤트를 discriminated union으로 정의한 SSE 파이프라인과, 토큰 스트림에서 인라인 인용을 추출하는 상태 머신 파서. 청크 분할·이스케이프·EOF 복구를 20개 이상의 엣지 케이스 테스트로 검증.",
    tags: ["TypeScript", "SSE", "State Machine"],
    gradient: "from-[#00d4aa] to-[#6c63ff]",
  },
  {
    id: "sdd-workflow",
    title: "AI 네이티브 개발 워크플로우",
    description:
      "Spec-Driven Development 기반 Claude Code 스킬 패키지. EARS 요구사항, 스펙 템플릿, 게이트 정의, 정책 탐색, 멀티 레포 오케스트레이션을 포함하며 디자이너 등 비개발자를 포함한 팀 전체에 도입.",
    tags: ["Claude Code", "SDD", "Process"],
    gradient: "from-[#ff6b6b] to-[#6c63ff]",
  },
];

export const experiences: Experience[] = [
  {
    id: "cryptoquant",
    title: "Frontend Engineer · CryptoQuant",
    // TODO: 입사 연월 채워 넣기 (예: "2021.03 – 현재")
    period: "재직 중",
    description:
      "온체인 데이터 분석 플랫폼의 프론트엔드 개발. LLM 스트리밍 UI, MCP 서버, AI 네이티브 개발 워크플로우 설계를 맡고, Next.js 서비스 운영과 Cloudflare·Stripe·Figma MCP 연동을 함께 담당.",
  },
  // TODO: 이전 경력 추가
];

export const skillCategories: SkillCategory[] = [
  { id: "lang", title: "Languages", skills: ["TypeScript", "JavaScript"] },
  {
    id: "frontend",
    title: "Frontend",
    skills: ["React", "Next.js", "TanStack Query", "Zustand", "Redux-Saga", "Tailwind CSS"],
  },
  {
    id: "ai",
    title: "AI · Agent",
    skills: ["MCP", "Claude Code", "SSE / Streaming", "Prompt Engineering"],
  },
  {
    id: "infra",
    title: "Infra · Tools",
    skills: ["Node.js", "Vitest", "Cloudflare", "AWS", "Stripe", "Figma"],
  },
];
