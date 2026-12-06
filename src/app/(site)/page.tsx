import {
  getBrandPartners,
  getCommercialCategories,
  getFooterData,
  getHomePageCopy,
  getResidentialCategories,
  getWhyChooseFeatures,
} from "@/lib/data";

import { HeroVideo } from "@/components/site/HeroVideo";
import { HomeClient } from "@/components/site/HomeClient";

export default async function HomePage() {
  const [copy, residential, commercial, whyChoose, brandPartners, { socials }] =
    await Promise.all([
      getHomePageCopy(),
      getResidentialCategories(),
      getCommercialCategories(),
      getWhyChooseFeatures(),
      getBrandPartners(),
      getFooterData(),
    ]);

  return (
    <>
      <HeroVideo videoUrl={copy.heroVideo} />
      <HomeClient
        residential={residential}
        commercial={commercial}
        whyChoose={whyChoose}
        brandPartners={brandPartners}
        copy={copy}
        socials={socials}
      />
    </>
  );
}
