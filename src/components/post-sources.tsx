import { formatDate, type PostSources } from "@/lib/posts";

const WORKLOG_URL =
  "https://github.com/jkoon90/jkoon90.github.io/tree/main/tools/worklog";

/** 글 하단: 이 글이 어떤 작업 로그에서 정리됐는지 */
export function PostSourcesNote({ sources }: { sources: PostSources }) {
  const range =
    sources.from === sources.to
      ? formatDate(sources.from)
      : `${formatDate(sources.from)} – ${formatDate(sources.to)}`;

  return (
    <aside className="mt-16 border-t border-gray-400 pt-6 text-copy-14 text-gray-900">
      이 글은 {range}의 작업 로그 {sources.logs}건을 바탕으로 정리했습니다.
      작업 로그는 Claude Code 세션이 끝날 때마다{" "}
      <a
        href={WORKLOG_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="link text-gray-1000"
      >
        자동으로 기록
      </a>
      됩니다.
    </aside>
  );
}
