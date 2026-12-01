import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
      <p className="text-6xl font-bold text-[#6c63ff] mb-4">404</p>
      <p className="text-[#8888a0] mb-8">페이지를 찾을 수 없어요.</p>
      <Link href="/" className="text-[#6c63ff] hover:text-[#a5a0ff] font-semibold">
        홈으로 →
      </Link>
    </main>
  );
}
