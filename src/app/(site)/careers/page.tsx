import { InnerPageHero } from "@/components/site/InnerPageHero";
import { getCareer, getCareersPageCopy, getFooterData } from "@/lib/data";

import { CareersPageClient } from "./CareersPageClient";

export default async function CareersPage() {
  const [career, copy, footer] = await Promise.all([
    getCareer(),
    getCareersPageCopy(),
    getFooterData(),
  ]);

  return (
    <>
      <InnerPageHero title={copy.heroTitle} imageSrc={copy.heroImage} />
      <CareersPageClient
        jobTitle={career?.jobTitle ?? "INTERIOR ARCHITECTURAL DESIGNER"}
        content={career?.content ?? ""}
        copy={copy}
        email={footer.email}
      />
    </>
  );
}
