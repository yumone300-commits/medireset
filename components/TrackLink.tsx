"use client";
import { track } from "@/lib/track";
export default function TrackLink({ href, event, className, children }: { href: string; event: string; className?: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a href={href} className={className} onClick={() => track(event, { location: "contact_page" })} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>
  );
}
