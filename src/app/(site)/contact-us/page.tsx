import { InnerPageHero } from "@/components/site/InnerPageHero";
import { getContactPageCopy, getFooterData } from "@/lib/data";

import { ContactPageClient } from "./ContactPageClient";

export default async function ContactPage() {
  const [copy, footer] = await Promise.all([
    getContactPageCopy(),
    getFooterData(),
  ]);
  const whatsapp =
    footer.socials.find((s) => s.icon === "whatsapp")?.href ??
    "https://wa.me/+96170234431";

  return (
    <>
      <InnerPageHero title={copy.heroTitle} imageSrc={copy.heroImage} />
      <ContactPageClient
        copy={copy}
        email={footer.email}
        phones={footer.phones}
        socials={footer.socials}
        whatsappHref={whatsapp}
      />
    </>
  );
}
