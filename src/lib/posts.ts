import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  draft: boolean;
  readingMinutes: number;
}

export interface Post extends PostMeta {
  content: string;
}

/**
 * 프로덕션 빌드에서는 draft 글을 제외한다. 개발 서버에서는 모두 보인다.
 * SHOW_DRAFTS=1 은 로컬 스크린샷 검증용 (배포 워크플로우에서는 쓰지 않는다).
 */
const showDrafts =
  process.env.NODE_ENV !== "production" || process.env.SHOW_DRAFTS === "1";

function toDateString(value: unknown, field: string, file: string): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "string" && !Number.isNaN(Date.parse(value))) {
    return value;
  }
  throw new Error(`[posts] ${file}: '${field}'는 YYYY-MM-DD 형식이어야 합니다.`);
}

function readPost(fileName: string): Post {
  const slug = fileName.replace(/\.mdx?$/, "");
  if (!SLUG_PATTERN.test(slug)) {
    throw new Error(
      `[posts] ${fileName}: 파일명은 소문자·숫자·하이픈만 사용할 수 있습니다.`,
    );
  }

  const raw = fs.readFileSync(path.join(POSTS_DIR, fileName), "utf8");
  const { data, content } = matter(raw);

  if (typeof data.title !== "string" || !data.title.trim()) {
    throw new Error(`[posts] ${fileName}: 'title'이 필요합니다.`);
  }
  if (typeof data.description !== "string" || !data.description.trim()) {
    throw new Error(`[posts] ${fileName}: 'description'이 필요합니다.`);
  }

  return {
    slug,
    title: data.title,
    description: data.description,
    date: toDateString(data.date, "date", fileName),
    updated: data.updated
      ? toDateString(data.updated, "updated", fileName)
      : undefined,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    draft: data.draft === true,
    readingMinutes: Math.max(1, Math.round(readingTime(content).minutes)),
    content,
  };
}

function loadAll(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(readPost)
    .filter((post) => showDrafts || !post.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getAllPosts(): PostMeta[] {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  return loadAll().map(({ content, ...meta }) => meta);
}

export function getPost(slug: string): Post | null {
  return loadAll().find((post) => post.slug === slug) ?? null;
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}
