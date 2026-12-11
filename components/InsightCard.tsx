import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Post } from "@/lib/store";

export const fmtDate = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString("ko-KR", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Asia/Seoul" }).replace(/\s/g, "").replace(/\.$/, "") : "");

export default function InsightCard({ post }: { post: Post }) {
  return (
    <Link href={`/insight/${post.slug}`} className="group flex h-full flex-col justify-between border-t-2 border-charcoal pt-6 pb-8">
      <div>
        {post.cover && (
          <div className="mb-6 overflow-hidden border border-line bg-paper">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.cover} alt="" width={1200} height={630} loading="lazy" decoding="async" className="aspect-[40/21] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          </div>
        )}
        <p className="flex items-center justify-between text-[13px] text-mute"><span className="font-semibold text-red">{post.category}</span><time dateTime={post.published_at || post.updated_at}>{fmtDate(post.published_at || post.updated_at)}</time></p>
        <h3 className="mt-5 text-[22px] font-bold leading-[1.45] transition-colors group-hover:text-red">{post.title}</h3>
        <p className="mt-3 line-clamp-3 text-[15px] leading-[1.75] text-mute">{post.description}</p>
      </div>
      <ArrowUpRight className="mt-6 size-6 text-charcoal transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-red" aria-hidden />
    </Link>
  );
}
