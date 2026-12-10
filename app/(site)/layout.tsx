import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";
import RevealObserver from "@/components/RevealObserver";
import UtmCapture from "@/components/UtmCapture";
import Analytics from "@/components/Analytics";
import JsonLd from "@/components/JsonLd";
import { getSite } from "@/lib/site";
import { organizationLd, websiteLd } from "@/lib/seo";

export const revalidate = 60;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const site = await getSite();
  return (
    <>
      <JsonLd data={[organizationLd(site), websiteLd()]} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-charcoal focus:px-4 focus:py-2 focus:text-white">본문 바로가기</a>
      <Header />
      <main id="main">{children}</main>
      <Footer site={site} />
      <MobileCTA phone={site.company.phone} />
      <RevealObserver />
      <UtmCapture />
      <Analytics />
    </>
  );
}
