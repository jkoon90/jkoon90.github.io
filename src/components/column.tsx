import { SiteFooter } from "@/components/site-footer";

/** 본문 한 컬럼(max-w-content, 가운데 정렬) + 푸터. 모든 페이지가 이걸로 감싼다. */
export function Column({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-content">
      {children}
      <SiteFooter />
    </div>
  );
}
