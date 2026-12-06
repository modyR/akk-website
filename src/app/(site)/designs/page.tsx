import Image from "next/image";
import Link from "next/link";

import { InnerPageHero } from "@/components/site/InnerPageHero";
import { getDesignsGalleryCategories, getDesignsPageCopy } from "@/lib/data";

export default async function DesignsPage() {
  const [copy, categories] = await Promise.all([
    getDesignsPageCopy(),
    getDesignsGalleryCategories(),
  ]);

  return (
    <>
      <InnerPageHero title={copy.heroTitle} imageSrc={copy.heroImage} />

      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <p className="font-[family-name:var(--font-body)] leading-relaxed text-dark/80">
            {copy.intro}
          </p>
        </div>
      </section>

      <section className="bg-light pb-20 md:pb-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className="group bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.label}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-6 text-center">
                <h2 className="text-xl font-bold">{cat.label}</h2>
                <span className="text-primary mt-3 inline-block text-sm font-bold tracking-widest">
                  {cat.cta}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
