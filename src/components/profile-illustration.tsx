import Image from "next/image";

/**
 * 홈 데스크톱 오른쪽 패널을 꽉 채우는 일러스트 (부모가 크기를 정한다).
 * 다크 모드에서는 반전하지 않고(인물 색이 뒤집힘) 밝기만 살짝 낮춘다.
 */
export function ProfileIllustration() {
  return (
    <Image
      src="/images/profile-illustration.webp"
      alt="개발자들이 가득한 군중 속에서 안경을 쓰고 웃고 있는 한 사람만 색이 칠해진 흑백 선화 일러스트"
      fill
      sizes="40vw"
      priority
      className="object-cover object-center dark:brightness-90"
    />
  );
}
