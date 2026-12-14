import "server-only";
import { publishedPosts } from "./insights-published";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import type { LeadStatus } from "./content";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type Lead = {
  id: string;
  created_at: string;
  hospital: string;
  specialty: string | null;
  region: string | null;
  manager: string;
  phone: string;
  website: string | null;
  budget: string | null;
  concern: string | null;
  interests: string[];
  topic: string | null;
  selfcheck_score: number | null;
  utm: Record<string, string>;
  referrer: string | null;
  landing: string | null;
  consent_at: string;
  status: LeadStatus;
  memo: string | null;
  next_contact: string | null;
  owner: string | null;
  updated_at: string;
};

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: string;
  author: string;
  body: string; // markdown-lite
  published: boolean;
  published_at: string | null;
  updated_at: string;
  naver_url: string | null;
  /** 대표 이미지 경로 (1200x630). 목록 썸네일·상단 이미지·공유 이미지로 사용 */
  cover?: string | null;
};

export type PortfolioItem = {
  id: string;
  title: string;
  specialty: string;
  summary: string;
  body: string;
  image_url: string | null;
  /** 병원의 게재 동의를 받은 실제 사례만 공개해야 합니다 */
  consent_confirmed: boolean;
  published: boolean;
  created_at: string;
};

export type SiteSettings = {
  businessNumber?: string | null;
  address?: string | null;
  phone?: string | null;
  email?: string | null;
  kakaoUrl?: string | null;
  privacyOfficer?: string | null;
  blog?: string | null;
  instagram?: string | null;
  youtube?: string | null;
  ceoPhotoUrl?: string | null;
};

type LocalDB = { leads: Lead[]; posts: Post[]; portfolio: PortfolioItem[]; settings: SiteSettings };

/* ------------------------------------------------------------------ */
/* Backend selection                                                   */
/* ------------------------------------------------------------------ */

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
export const storeBackend: "supabase" | "local" = SUPABASE_URL && SUPABASE_KEY ? "supabase" : "local";

/* ---------------------------- local JSON ---------------------------- */
const DB_PATH = process.env.LOCAL_DB_PATH || path.join(process.cwd(), "data", "db.json");
let queue: Promise<unknown> = Promise.resolve();

async function readLocal(): Promise<LocalDB> {
  try {
    const raw = await fs.readFile(DB_PATH, "utf8");
    const db = JSON.parse(raw) as LocalDB;
    return { leads: db.leads || [], posts: db.posts || [], portfolio: db.portfolio || [], settings: db.settings || {} };
  } catch {
    return { leads: [], posts: [], portfolio: [], settings: {} };
  }
}

function mutateLocal<T>(fn: (db: LocalDB) => T): Promise<T> {
  const run = queue.then(async () => {
    const db = await readLocal();
    const result = fn(db);
    await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
    const tmp = DB_PATH + ".tmp";
    await fs.writeFile(tmp, JSON.stringify(db, null, 2), "utf8");
    await fs.rename(tmp, DB_PATH);
    return result;
  });
  queue = run.catch(() => undefined);
  return run;
}

/* ----------------------------- Supabase ----------------------------- */
async function sb<T>(pathAndQuery: string, init: RequestInit & { prefer?: string; revalidate?: number; tags?: string[] } = {}): Promise<T> {
  const { revalidate, tags, prefer, ...rest } = init;
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${pathAndQuery}`, {
    ...rest,
    ...(revalidate !== undefined ? { next: { revalidate, tags } } : { cache: "no-store" as const }),
    headers: {
      apikey: SUPABASE_KEY!,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json",
      ...(prefer ? { Prefer: prefer } : {}),
    },
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
  const text = await res.text();
  return (text ? JSON.parse(text) : null) as T;
}

/* ------------------------------------------------------------------ */
/* Leads                                                               */
/* ------------------------------------------------------------------ */

export type NewLead = Omit<Lead, "id" | "created_at" | "updated_at" | "status" | "memo" | "next_contact" | "owner">;

export async function createLead(input: NewLead): Promise<Lead> {
  const now = new Date().toISOString();
  const lead: Lead = { ...input, id: crypto.randomUUID(), created_at: now, updated_at: now, status: "신규 문의", memo: null, next_contact: null, owner: null };
  if (storeBackend === "supabase") {
    const rows = await sb<Lead[]>("leads", { method: "POST", body: JSON.stringify(lead), prefer: "return=representation" });
    return rows[0];
  }
  await mutateLocal((db) => db.leads.unshift(lead));
  return lead;
}

export async function listLeads(): Promise<Lead[]> {
  if (storeBackend === "supabase") return sb<Lead[]>("leads?select=*&order=created_at.desc");
  return (await readLocal()).leads.sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export async function updateLead(id: string, patch: Partial<Pick<Lead, "status" | "memo" | "next_contact" | "owner">>) {
  const data = { ...patch, updated_at: new Date().toISOString() };
  if (storeBackend === "supabase") return sb(`leads?id=eq.${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(data) });
  return mutateLocal((db) => {
    const l = db.leads.find((x) => x.id === id);
    if (l) Object.assign(l, data);
  });
}

export async function deleteLead(id: string) {
  if (storeBackend === "supabase") return sb(`leads?id=eq.${encodeURIComponent(id)}`, { method: "DELETE" });
  return mutateLocal((db) => {
    db.leads = db.leads.filter((x) => x.id !== id);
  });
}

/** 보유기간이 지난 상담 데이터 파기. 파기 건수를 반환합니다. */
export async function purgeExpiredLeads(days: number): Promise<number> {
  const cutoff = new Date(Date.now() - days * 86400000).toISOString();
  if (storeBackend === "supabase") {
    const rows = await sb<Lead[]>(`leads?created_at=lt.${cutoff}`, { method: "DELETE", prefer: "return=representation" });
    return rows?.length || 0;
  }
  return mutateLocal((db) => {
    const before = db.leads.length;
    db.leads = db.leads.filter((l) => l.created_at >= cutoff);
    return before - db.leads.length;
  });
}

/* ------------------------------------------------------------------ */
/* Posts (INSIGHT)                                                     */
/* ------------------------------------------------------------------ */

export async function listPosts(opts: { publishedOnly?: boolean } = {}): Promise<Post[]> {
  if (opts.publishedOnly) {
    // 공개 페이지는 DB 장애 시에도 렌더링되도록 빈 목록으로 대체
    try { return await listPostsRaw(opts); } catch (e) { console.error("[posts] read failed", e); return []; }
  }
  return listPostsRaw(opts);
}

async function listPostsRaw(opts: { publishedOnly?: boolean }): Promise<Post[]> {
  let posts: Post[];
  if (storeBackend === "supabase") {
    posts = await sb<Post[]>(`posts?select=*${opts.publishedOnly ? "&published=eq.true" : ""}&order=published_at.desc.nullslast`, opts.publishedOnly ? { revalidate: 60, tags: ["posts"] } : {});
  } else {
    posts = (await readLocal()).posts;
    if (opts.publishedOnly) posts = posts.filter((p) => p.published);
  }
  // 코드로 관리하는 공개 글을 합칩니다(같은 slug 는 DB 가 우선).
  // DB 글에 대표 이미지가 없으면 같은 slug 의 코드 관리 글 이미지를 사용합니다.
  const seedCover = new Map(publishedPosts.map((p) => [p.slug, p.cover]));
  posts = posts.map((p) => (p.cover ? p : { ...p, cover: seedCover.get(p.slug) ?? null }));
  const have = new Set(posts.map((p) => p.slug));
  posts = [...posts, ...publishedPosts.filter((p) => !have.has(p.slug))];
  return posts.sort((a, b) => (b.published_at || b.updated_at).localeCompare(a.published_at || a.updated_at));
}

export async function getPost(slug: string): Promise<Post | null> {
  const fallback = publishedPosts.find((p) => p.slug === slug) || null;
  if (storeBackend === "supabase") {
    try {
      const rows = await sb<Post[]>(`posts?slug=eq.${encodeURIComponent(slug)}&select=*`, { revalidate: 60, tags: ["posts"] });
      const row = rows[0];
      return row ? { ...row, cover: row.cover || fallback?.cover || null } : fallback;
    } catch (e) { console.error("[posts] get failed", e); return fallback; }
  }
  return (await readLocal()).posts.find((p) => p.slug === slug) || fallback;
}

export async function upsertPost(post: Post) {
  if (storeBackend === "supabase") {
    // cover 는 코드 관리 글 전용 필드라 DB 컬럼이 없을 수 있으므로 제외하고 저장합니다.
    const { cover: _cover, ...row } = post;
    void _cover;
    return sb("posts?on_conflict=slug", { method: "POST", body: JSON.stringify(row), prefer: "resolution=merge-duplicates" });
  }
  return mutateLocal((db) => {
    const i = db.posts.findIndex((p) => p.slug === post.slug);
    if (i >= 0) db.posts[i] = post;
    else db.posts.push(post);
  });
}

export async function deletePost(slug: string) {
  if (storeBackend === "supabase") return sb(`posts?slug=eq.${encodeURIComponent(slug)}`, { method: "DELETE" });
  return mutateLocal((db) => {
    db.posts = db.posts.filter((p) => p.slug !== slug);
  });
}

/* ------------------------------------------------------------------ */
/* Portfolio                                                           */
/* ------------------------------------------------------------------ */

export async function listPortfolio(opts: { publishedOnly?: boolean } = {}): Promise<PortfolioItem[]> {
  if (opts.publishedOnly) {
    try { return await listPortfolioRaw(opts); } catch (e) { console.error("[portfolio] read failed", e); return []; }
  }
  return listPortfolioRaw(opts);
}

async function listPortfolioRaw(opts: { publishedOnly?: boolean }): Promise<PortfolioItem[]> {
  let items: PortfolioItem[];
  if (storeBackend === "supabase") items = await sb<PortfolioItem[]>("portfolio?select=*&order=created_at.desc", opts.publishedOnly ? { revalidate: 60, tags: ["portfolio"] } : {});
  else items = (await readLocal()).portfolio;
  if (opts.publishedOnly) items = items.filter((i) => i.published && i.consent_confirmed);
  return items;
}

export async function upsertPortfolio(item: PortfolioItem) {
  if (storeBackend === "supabase") return sb("portfolio?on_conflict=id", { method: "POST", body: JSON.stringify(item), prefer: "resolution=merge-duplicates" });
  return mutateLocal((db) => {
    const i = db.portfolio.findIndex((p) => p.id === item.id);
    if (i >= 0) db.portfolio[i] = item;
    else db.portfolio.unshift(item);
  });
}

export async function deletePortfolio(id: string) {
  if (storeBackend === "supabase") return sb(`portfolio?id=eq.${encodeURIComponent(id)}`, { method: "DELETE" });
  return mutateLocal((db) => {
    db.portfolio = db.portfolio.filter((p) => p.id !== id);
  });
}

/* ------------------------------------------------------------------ */
/* Settings                                                            */
/* ------------------------------------------------------------------ */

export async function getStoredSettings(): Promise<SiteSettings> {
  try {
    if (storeBackend === "supabase") {
      const rows = await sb<{ key: string; value: SiteSettings }[]>("settings?key=eq.site&select=*", { revalidate: 60, tags: ["settings"] });
      return rows[0]?.value || {};
    }
    return (await readLocal()).settings;
  } catch (e) {
    console.error("[settings] read failed", e);
    return {};
  }
}

export async function saveSettings(value: SiteSettings) {
  if (storeBackend === "supabase") return sb("settings?on_conflict=key", { method: "POST", body: JSON.stringify({ key: "site", value }), prefer: "resolution=merge-duplicates" });
  return mutateLocal((db) => {
    db.settings = value;
  });
}
