import { SiteFooter } from "@/components/site-footer";

/**
 * 본문 한 컬럼(max-w-content) + 푸터.
 * align="start"는 홈 데스크톱처럼 오른쪽에 일러스트가 붙을 때 왼쪽 정렬.
 */
export function Column({
  children,
  align = "center",
}: {
  children: React.ReactNode;
  align?: "center" | "start";
}) {
  return (
    <div
      className={`mx-auto w-full max-w-content ${align === "start" ? "lg:mx-0" : ""}`}
    >
      {children}
      <SiteFooter />
    </div>
  );
}
