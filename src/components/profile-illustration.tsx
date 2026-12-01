import Image from "next/image";
import { CrowdOverlay } from "@/components/crowd-overlay";

/**
 * 홈 데스크톱 오른쪽 패널을 꽉 채우는 일러스트 (부모가 크기를 정한다).
 * 위에 군중 인터랙션 레이어(hover 채색, 대화창)를 겹친다.
 * 다크 모드에서는 반전하지 않고(인물 색이 뒤집힘) 밝기만 살짝 낮춘다.
 */
export function ProfileIllustration() {
  return (
    <div className="relative h-full w-full dark:brightness-90">
      <Image
        src="/images/profile-illustration.webp"
        alt="개발자들이 가득한 군중 속에서 안경을 쓰고 웃고 있는 한 사람만 색이 칠해진 흑백 선화 일러스트"
        fill
        sizes="40vw"
        priority
        className="object-cover object-center"
      />
      <CrowdOverlay />
    </div>
  );
}
