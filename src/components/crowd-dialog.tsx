type CrowdDialogProps = {
  speaker: string;
  text: string;
  shown: number;
  onAdvance: () => void;
  onClose: () => void;
};

/**
 * 오른쪽 패널 아래쪽에 뜨는 게임식 대화창 (표시 전용).
 * 타자 효과로 보이는 글자는 스크린 리더에서 숨기고, 전체 문장은 sr-only로 한 번에 읽힌다.
 */
export function CrowdDialog({
  speaker,
  text,
  shown,
  onAdvance,
  onClose,
}: CrowdDialogProps) {
  const done = shown >= text.length;

  return (
    <div
      onClick={onAdvance}
      className="cursor-pointer border-2 border-gray-1000 bg-background-1 px-5 pt-3 pb-4"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-label-14 font-semibold text-gray-1000">{speaker}</p>
        <button
          type="button"
          aria-label="닫기"
          onClick={(event) => {
            event.stopPropagation();
            onClose();
          }}
          className="-mr-2 px-2 text-label-14 text-gray-900 hover:text-gray-1000"
        >
          ✕
        </button>
      </div>
      <p aria-hidden="true" className="mt-2 min-h-14 text-copy-16 text-gray-1000">
        {text.slice(0, shown)}
        {done && <span className="ml-1 text-label-13 text-gray-900">▼</span>}
      </p>
      <p className="sr-only">
        {speaker}: {text}
      </p>
    </div>
  );
}
