export default function SectionHead({ eyebrow, title, desc, invert = false, align = "left", as = "h2" }: { eyebrow?: string; title: React.ReactNode; desc?: React.ReactNode; invert?: boolean; align?: "left" | "center"; as?: "h1" | "h2" }) {
  const H = as;
  return (
    <div className={`reveal ${align === "center" ? "text-center mx-auto" : ""} max-w-[880px]`}>
      {eyebrow && <p className={`eyebrow mb-5 ${invert ? "text-red" : "text-red"}`}>{eyebrow}</p>}
      <H className={`h-section ${invert ? "text-white!" : ""}`}>{title}</H>
      {desc && <div className={`mt-6 text-[17px] md:text-[19px] leading-[1.75] ${invert ? "text-white/70" : "text-mute"}`}>{desc}</div>}
    </div>
  );
}
