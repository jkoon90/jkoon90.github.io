/** 홈 화면의 섹션. 제목은 작은 보조 텍스트, 내용은 그 아래 목록. */
export function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="text-label-14 text-gray-900 mb-3">{title}</h2>
      {children}
    </section>
  );
}
