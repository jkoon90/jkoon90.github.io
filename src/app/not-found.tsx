import Link from "next/link";
import { Column } from "@/components/column";

export default function NotFound() {
  return (
    <Column>
      <main>
        <h1 className="text-heading-24 text-gray-1000">
          페이지를 찾을 수 없어요
        </h1>
        <p className="mt-2 text-copy-16 text-gray-900">
          주소가 바뀌었거나 삭제된 페이지예요.
        </p>
        <Link
          href="/"
          className="link mt-6 inline-block text-copy-16 text-gray-1000"
        >
          홈으로
        </Link>
      </main>
    </Column>
  );
}
