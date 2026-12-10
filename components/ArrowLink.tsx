import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Variant = "red" | "dark" | "outline" | "white" | "ghost-white" | "text";
const styles: Record<Variant, string> = {
  red: "bg-red text-white hover:bg-red-dark",
  dark: "bg-charcoal text-white hover:bg-black",
  outline: "border border-charcoal text-charcoal hover:bg-charcoal hover:text-white",
  white: "bg-white text-red hover:bg-charcoal hover:text-white",
  "ghost-white": "border border-white/60 text-white hover:bg-white hover:text-charcoal",
  text: "text-charcoal underline-offset-4 hover:text-red px-0! h-auto!",
};

export default function ArrowLink({ href, children, variant = "red", className = "", size = "md" }: { href: string; children: React.ReactNode; variant?: Variant; className?: string; size?: "md" | "lg" }) {
  const sz = size === "lg" ? "h-[60px] px-8 text-[17px]" : "h-[52px] px-6 text-[15px]";
  return (
    <Link href={href} className={`arrow-move inline-flex items-center justify-center gap-3 font-semibold transition-colors ${sz} ${styles[variant]} ${className}`}>
      <span>{children}</span>
      <ArrowRight aria-hidden className="size-[18px]" strokeWidth={2.2} />
    </Link>
  );
}
