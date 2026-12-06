import { SiteChrome } from "@/components/site/SiteChrome";
import { getFooterData, getNavLinks, getSiteBranding } from "@/lib/data";

/** Always read latest CMS content from MongoDB (no static page cache). */
export const dynamic = "force-dynamic";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [footer, navLinks, branding] = await Promise.all([
    getFooterData(),
    getNavLinks(),
    getSiteBranding(),
  ]);

  return (
    <SiteChrome
      footer={footer}
      navLinks={navLinks}
      logoUrl={branding.logoUrl}
      whatsappUrl={branding.whatsappUrl}
    >
      {children}
    </SiteChrome>
  );
}
