import Image from "next/image";

/**
 * 홈 오른쪽 일러스트: 개발자 군중 속 한 사람.
 * 다크 모드에서는 반전하지 않고(인물 색이 뒤집힘) 밝기만 살짝 낮춘다.
 */
export function ProfileIllustration() {
  return (
    <Image
      src="/images/profile-illustration.webp"
      alt="개발자들이 가득한 군중 속에서 안경을 쓰고 웃고 있는 한 사람만 색이 칠해진 흑백 선화 일러스트"
      width={768}
      height={1376}
      priority
      className="h-auto w-full rounded-lg border border-gray-400 dark:brightness-90 dark:border-gray-600"
    />
  );
}
