import { SiteChrome } from "@/components/site/SiteChrome";
import { getFooterData, getNavLinks, getSiteBranding } from "@/lib/data";

/** ISR: cached for 1h; the dashboard calls /api/revalidate on every save for instant updates. */
export const revalidate = 3600;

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
