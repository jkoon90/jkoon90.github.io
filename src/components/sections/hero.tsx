"use client";

import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center text-center px-6 bg-[radial-gradient(ellipse_at_center,_rgba(108,99,255,0.15)_0%,_transparent_70%)]"
    >
      <div>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
          안녕하세요, <span className="text-[#6c63ff]">배준경</span>입니다
        </h1>
        <p className="text-xl md:text-2xl text-[#00d4aa] font-semibold mb-6">
          Frontend Engineer · LLM UI &amp; AI Tooling
        </p>
        <p className="text-[#8888a0] max-w-xl mx-auto mb-10 leading-relaxed">
          LLM 출력과 프로덕션 UI가 만나는 지점에서 일합니다. TypeScript와
          Next.js로 스트리밍 인터페이스, 에이전트 툴링, AI 네이티브 개발
          워크플로우를 만들고 모델의 출력을 실제 제품으로 연결합니다.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            variant="primary"
            onClick={() =>
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Projects
          </Button>
          <a
            href="https://github.com/jkoon90"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" className="w-full">
              GitHub
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
