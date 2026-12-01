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
  /** 주요 프로젝트·작업 (한 줄씩, 공개 가능한 수준으로 일반화) */
  highlights?: string[];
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

// 출처: LinkedIn 경력 + 경력기술서 (2026-12 기준)
export const work: Work[] = [
  {
    id: "cryptoquant",
    company: "CryptoQuant",
    companyUrl: "https://cryptoquant.com",
    role: "Frontend Web Developer",
    period: "2020.09 – 현재",
    highlights: [
      "프로차트: TradingView 차트 라이브러리 기반 차트 빌더 개발과 신규 구조로의 이관",
      "알람: 서드파티 없이 자체 개발, 범위·이동평균·변화율 조건과 프리셋 알람·공유로 확장",
      "결제: Stripe API 직접 연동부터 임베디드 결제·체험판·API 크레딧 충전까지",
      "리팩토링: 레거시 프론트엔드를 redux-saga 모듈 구조의 새 레포로 이관",
      "디자인 시스템과 품질: 디자인 토큰·공용 컴포넌트, Storybook, Vitest 테스트 CI",
      "AI: AI 챗봇 UI, MCP 서버, Claude Code 기반 팀 개발 워크플로우 설계",
      "그 외 퀵테이크·리서치 콘텐츠, 세일즈·마케팅용 어드민, AWS EB + GitHub Actions 배포 파이프라인",
    ],
  },
  {
    id: "coinone",
    company: "코인원",
    companyUrl: "https://coinone.co.kr",
    role: "Frontend Web Developer",
    period: "2020.05 – 2020.09",
    highlights: ["커뮤니티 페이지 디자인 리뉴얼 (Angular, RxJS)"],
  },
  {
    id: "bitholla",
    company: "bitHolla",
    role: "Frontend Developer",
    period: "2019.08 – 2020.05",
    highlights: [
      "가상자산 거래소 키트 오픈소스 제작과 이를 활용하는 B2B 서비스 페이지",
      "ccxt로 여러 거래소 마켓 데이터를 한 화면에 모은 그리드 대시보드 (React, TradingView)",
    ],
  },
  {
    id: "fiftybridge",
    company: "피프티브릿지",
    role: "Frontend Developer",
    period: "2017.11 – 2019.07",
    highlights: [
      "에너지 모니터링 시스템(EMS): 전력 공급 현황을 차트와 그리드 레이아웃으로 시각화",
      "부동산 스타트업 B2B 페이지, 웨딩 정보 플랫폼 하이브리드 웹앱 (React, Cordova)",
    ],
  },
  {
    id: "nemoux",
    company: "NEMOUX",
    role: "Frontend Developer",
    period: "2017.02 – 2017.08",
    highlights: ["플랫폼 관리자 애플리케이션 프론트엔드 (Angular)"],
  },
];
