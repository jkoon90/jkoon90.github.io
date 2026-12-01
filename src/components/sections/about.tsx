"use client";

import { SectionHeader } from "@/components/ui/section-header";
import { useFadeIn } from "@/lib/hooks";

const info = [
  { label: "Name", value: "배준경 (Junkyung Bae)" },
  { label: "Role", value: "Frontend Engineer @ CryptoQuant" },
  { label: "GitHub", value: "jkoon90" },
  { label: "Focus", value: "LLM UI, MCP, AI-native workflow" },
];

export function About() {
  const { ref, isVisible } = useFadeIn();

  return (
    <section id="about" className="py-24 px-6">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
        }`}
      >
        <SectionHeader title="About Me" subtitle="개발자 소개" />
        <div className="grid md:grid-cols-2 gap-12">
          <div className="text-[#e0e0e0] leading-relaxed space-y-4">
            <p>
              온체인 데이터 분석 플랫폼 CryptoQuant에서 프론트엔드를 맡고
              있습니다. 최근에는 LLM 응답을 스트리밍으로 보여주는 UI 인프라,
              데이터를 AI 에이전트에 연결하는 MCP 서버, 팀 전체가 쓰는 AI 네이티브
              개발 워크플로우를 만들고 있습니다.
            </p>
            {/* TODO: 일하는 방식·가치관을 한두 문장으로 직접 추가 */}
          </div>
          <div className="space-y-4">
            {info.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-4 py-3 border-b border-white/5"
              >
                <span className="text-[#6c63ff] font-semibold min-w-[80px]">
                  {item.label}
                </span>
                <span className="text-[#e0e0e0]">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
