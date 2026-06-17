import "server-only";

import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import type { Comment, NewPost, Post } from "./types";

// ============================================================
// SQLite 데이터 계층 (서버 전용)
//
// API 라우트에서만 호출된다. 클라이언트는 fetch로 API를 통해 접근.
// dev 환경 HMR에서 커넥션이 중복 생성되지 않도록 globalThis에 캐시.
// ============================================================

const g = globalThis as unknown as { __boardDb?: Database.Database };

function init(): Database.Database {
  const dir = path.join(process.cwd(), "data");
  fs.mkdirSync(dir, { recursive: true });
  const db = new Database(path.join(dir, "board.db"));
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");

  db.exec(`
    CREATE TABLE IF NOT EXISTS posts (
      id         TEXT PRIMARY KEY,
      team       TEXT NOT NULL,
      title      TEXT NOT NULL,
      content    TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS comments (
      id         TEXT PRIMARY KEY,
      post_id    TEXT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
      content    TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_comments_post_id ON comments(post_id);
  `);

  seed(db);
  return db;
}

function getDb(): Database.Database {
  if (!g.__boardDb) g.__boardDb = init();
  return g.__boardDb;
}

// ------------------------------------------------------------
// 시드 (테이블이 비어 있을 때 1회)
// ------------------------------------------------------------
function seed(db: Database.Database): void {
  const count = (db.prepare("SELECT COUNT(*) AS n FROM posts").get() as {
    n: number;
  }).n;
  if (count > 0) return;

  const posts: Post[] = [
    {
      id: "seed-1",
      team: "마케팅팀",
      title: "캠페인 카피 초안을 빠르게 뽑아줄 AI가 필요해요",
      content:
        "신제품 출시 때마다 카피 초안을 잡는 데 시간이 오래 걸립니다. 브랜드 톤을 학습해서 SNS·뉴스레터·배너용 문구를 한 번에 여러 버전 제안해 주는 도구가 있으면 좋겠어요. A/B 테스트용 변형도 자동으로요.",
      createdAt: "2026-06-15T01:20:00.000Z",
    },
    {
      id: "seed-2",
      team: "고객지원팀",
      title: "반복 문의 자동 분류 + 답변 추천",
      content:
        "하루에 들어오는 문의 중 절반 이상이 비슷한 내용입니다. 들어온 티켓을 카테고리로 자동 분류하고, 과거 답변을 바탕으로 초안을 추천해 주면 응대 속도가 크게 빨라질 것 같아요.",
      createdAt: "2026-06-16T05:45:00.000Z",
    },
    {
      id: "seed-3",
      team: "개발팀",
      title: "PR 리뷰를 도와줄 코드 리뷰 어시스턴트",
      content:
        "코드 리뷰에 들어가는 시간이 점점 늘고 있습니다. 변경된 diff를 읽고 버그 가능성·스타일 이슈를 1차로 짚어 주는 어시스턴트가 있으면 리뷰어 부담을 덜 수 있겠습니다.",
      createdAt: "2026-06-16T23:10:00.000Z",
    },
  ];
  const comments: Comment[] = [
    {
      id: "comment-1",
      postId: "seed-1",
      content: "저희 팀도 딱 필요해요. 브랜드 톤 학습이 핵심일 것 같습니다.",
      createdAt: "2026-06-15T03:10:00.000Z",
    },
    {
      id: "comment-2",
      postId: "seed-3",
      content:
        "1차 리뷰만 자동화돼도 리뷰어 부담이 확 줄 것 같네요. 적극 공감합니다.",
      createdAt: "2026-06-17T00:35:00.000Z",
    },
  ];

  const insertPost = db.prepare(
    "INSERT INTO posts (id, team, title, content, created_at) VALUES (@id, @team, @title, @content, @createdAt)"
  );
  const insertComment = db.prepare(
    "INSERT INTO comments (id, post_id, content, created_at) VALUES (@id, @postId, @content, @createdAt)"
  );
  const tx = db.transaction(() => {
    for (const p of posts) insertPost.run(p);
    for (const c of comments) insertComment.run(c);
  });
  tx();
}

// ------------------------------------------------------------
// 행 → 타입 매핑
// ------------------------------------------------------------
type PostRow = {
  id: string;
  team: string;
  title: string;
  content: string;
  created_at: string;
};
type CommentRow = {
  id: string;
  post_id: string;
  content: string;
  created_at: string;
};

const toPost = (r: PostRow): Post => ({
  id: r.id,
  team: r.team,
  title: r.title,
  content: r.content,
  createdAt: r.created_at,
});
const toComment = (r: CommentRow): Comment => ({
  id: r.id,
  postId: r.post_id,
  content: r.content,
  createdAt: r.created_at,
});

// ------------------------------------------------------------
// 게시글
// ------------------------------------------------------------
export function dbGetPosts(): Post[] {
  const rows = getDb()
    .prepare("SELECT * FROM posts ORDER BY created_at DESC")
    .all() as PostRow[];
  return rows.map(toPost);
}

export function dbGetPost(id: string): Post | null {
  const row = getDb()
    .prepare("SELECT * FROM posts WHERE id = ?")
    .get(id) as PostRow | undefined;
  return row ? toPost(row) : null;
}

export function dbAddPost(input: NewPost): Post {
  const post: Post = {
    id: crypto.randomUUID(),
    team: input.team.trim(),
    title: input.title.trim(),
    content: input.content.trim(),
    createdAt: new Date().toISOString(),
  };
  getDb()
    .prepare(
      "INSERT INTO posts (id, team, title, content, created_at) VALUES (@id, @team, @title, @content, @createdAt)"
    )
    .run(post);
  return post;
}

// ------------------------------------------------------------
// 댓글
// ------------------------------------------------------------
export function dbGetComments(postId: string): Comment[] {
  const rows = getDb()
    .prepare("SELECT * FROM comments WHERE post_id = ? ORDER BY created_at ASC")
    .all(postId) as CommentRow[];
  return rows.map(toComment);
}

export function dbGetCommentCounts(): Record<string, number> {
  const rows = getDb()
    .prepare("SELECT post_id, COUNT(*) AS n FROM comments GROUP BY post_id")
    .all() as { post_id: string; n: number }[];
  const counts: Record<string, number> = {};
  for (const r of rows) counts[r.post_id] = r.n;
  return counts;
}

export function dbAddComment(postId: string, content: string): Comment {
  const comment: Comment = {
    id: crypto.randomUUID(),
    postId,
    content: content.trim(),
    createdAt: new Date().toISOString(),
  };
  getDb()
    .prepare(
      "INSERT INTO comments (id, post_id, content, created_at) VALUES (@id, @postId, @content, @createdAt)"
    )
    .run(comment);
  return comment;
}
