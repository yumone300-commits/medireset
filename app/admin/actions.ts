"use server";
import crypto from "crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath, revalidateTag } from "next/cache";
import { checkPassword, createSessionToken, isAdmin, SESSION_COOKIE, sessionCookieOptions, adminConfigured } from "@/lib/auth";
import { deleteLead, deletePortfolio, deletePost, getPost, listPosts, purgeExpiredLeads, saveSettings, updateLead, upsertPortfolio, upsertPost, type Post } from "@/lib/store";
import { leadStatuses, type LeadStatus } from "@/lib/content";
import { seedPosts } from "@/lib/insights-seed";
import { siteConfig } from "@/site.config";

async function guard() {
  if (!(await isAdmin())) redirect("/admin/login");
}
const str = (fd: FormData, k: string, max = 500) => String(fd.get(k) ?? "").trim().slice(0, max);
const urlOrNull = (v: string) => (v && /^https?:\/\//i.test(v) ? v : null);

/* ---------- auth ---------- */
const attempts = new Map<string, { n: number; until: number }>();
export async function loginAction(_prev: { error?: string } | undefined, fd: FormData) {
  if (!adminConfigured()) return { error: "관리자 환경변수(ADMIN_PASSWORD, ADMIN_SESSION_SECRET)가 설정되지 않았습니다." };
  const ip = ((await headers()).get("x-forwarded-for") || "local").split(",")[0];
  const a = attempts.get(ip);
  if (a && a.until > Date.now()) return { error: "로그인 시도가 많습니다. 10분 후 다시 시도해 주세요." };
  if (!checkPassword(String(fd.get("password") || ""))) {
    const n = (a?.n || 0) + 1;
    attempts.set(ip, { n, until: n >= 5 ? Date.now() + 10 * 60_000 : 0 });
    return { error: "비밀번호가 올바르지 않습니다." };
  }
  attempts.delete(ip);
  (await cookies()).set(SESSION_COOKIE, createSessionToken(), sessionCookieOptions);
  redirect("/admin");
}
export async function logoutAction() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}

/* ---------- leads ---------- */
export async function updateLeadAction(fd: FormData) {
  await guard();
  const id = str(fd, "id", 64);
  const status = str(fd, "status", 20) as LeadStatus;
  const next = str(fd, "next_contact", 10);
  await updateLead(id, {
    status: leadStatuses.includes(status) ? status : "신규 문의",
    memo: str(fd, "memo", 4000) || null,
    next_contact: /^\d{4}-\d{2}-\d{2}$/.test(next) ? next : null,
    owner: str(fd, "owner", 40) || null,
  });
  revalidatePath("/admin");
}
export async function deleteLeadAction(fd: FormData) {
  await guard();
  await deleteLead(str(fd, "id", 64));
  revalidatePath("/admin");
}
export async function purgeLeadsAction() {
  await guard();
  const n = await purgeExpiredLeads(siteConfig.leadRetentionDays);
  revalidatePath("/admin");
  redirect(`/admin?purged=${n}`);
}

/* ---------- posts ---------- */
function refreshPublic() {
  revalidateTag("posts");
  revalidatePath("/", "layout");
}
export async function seedPostsAction() {
  await guard();
  const existing = new Set((await listPosts()).map((p) => p.slug));
  for (const p of seedPosts) if (!existing.has(p.slug)) await upsertPost({ ...p, updated_at: new Date().toISOString() });
  revalidatePath("/admin/posts");
}
export async function savePostAction(fd: FormData) {
  await guard();
  const original = str(fd, "original_slug", 120);
  let slug = str(fd, "slug", 120).toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "");
  if (!slug) slug = `post-${crypto.randomBytes(3).toString("hex")}`;
  const prev = original ? await getPost(original) : null;
  const published = fd.get("published") === "on";
  const now = new Date().toISOString();
  const post: Post = {
    slug,
    title: str(fd, "title", 200),
    description: str(fd, "description", 300),
    category: str(fd, "category", 40) || "인사이트",
    author: str(fd, "author", 40) || siteConfig.company.ceo,
    body: str(fd, "body", 50000),
    naver_url: urlOrNull(str(fd, "naver_url", 300)),
    published,
    published_at: published ? prev?.published_at || now : prev?.published_at || null,
    updated_at: now,
  };
  if (!post.title) redirect(`/admin/posts/${original || "new"}?error=title`);
  if (original && original !== slug) await deletePost(original);
  await upsertPost(post);
  refreshPublic();
  redirect(`/admin/posts?saved=${slug}`);
}
export async function togglePostAction(fd: FormData) {
  await guard();
  const p = await getPost(str(fd, "slug", 120));
  if (!p) return;
  const published = !p.published;
  await upsertPost({ ...p, published, published_at: published ? p.published_at || new Date().toISOString() : p.published_at, updated_at: new Date().toISOString() });
  refreshPublic();
  revalidatePath("/admin/posts");
}
export async function deletePostAction(fd: FormData) {
  await guard();
  await deletePost(str(fd, "slug", 120));
  refreshPublic();
  revalidatePath("/admin/posts");
}

/* ---------- portfolio ---------- */
export async function savePortfolioAction(fd: FormData) {
  await guard();
  const consent = fd.get("consent_confirmed") === "on";
  await upsertPortfolio({
    id: str(fd, "id", 64) || crypto.randomUUID(),
    title: str(fd, "title", 200),
    specialty: str(fd, "specialty", 40),
    summary: str(fd, "summary", 500),
    body: str(fd, "body", 10000),
    image_url: urlOrNull(str(fd, "image_url", 500)),
    consent_confirmed: consent,
    published: consent && fd.get("published") === "on", // 게재 동의 없이 공개 불가
    created_at: str(fd, "created_at", 40) || new Date().toISOString(),
  });
  revalidateTag("portfolio");
  revalidatePath("/", "layout");
  revalidatePath("/admin/portfolio");
}
export async function deletePortfolioAction(fd: FormData) {
  await guard();
  await deletePortfolio(str(fd, "id", 64));
  revalidateTag("portfolio");
  revalidatePath("/", "layout");
}

/* ---------- settings ---------- */
export async function saveSettingsAction(fd: FormData) {
  await guard();
  const v = (k: string) => str(fd, k, 300) || null;
  await saveSettings({
    businessNumber: v("businessNumber"), address: v("address"), phone: v("phone"), email: v("email"),
    kakaoUrl: urlOrNull(str(fd, "kakaoUrl", 300)), privacyOfficer: v("privacyOfficer"),
    blog: urlOrNull(str(fd, "blog", 300)), instagram: urlOrNull(str(fd, "instagram", 300)), youtube: urlOrNull(str(fd, "youtube", 300)),
    ceoPhotoUrl: urlOrNull(str(fd, "ceoPhotoUrl", 500)),
  });
  revalidateTag("settings");
  revalidatePath("/", "layout");
  redirect("/admin/settings?saved=1");
}
