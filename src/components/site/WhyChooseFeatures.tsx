export type WhyChooseFeatureItem = {
  title: string;
  desc: string;
};

export function WhyChooseFeatures({
  features,
}: {
  features: WhyChooseFeatureItem[];
}) {
  return (
    <div className="mx-auto w-full max-w-5xl border-y border-black/[0.06]">
      <div className="grid grid-cols-1 divide-y divide-black/10 md:grid-cols-2 md:divide-x md:divide-y-0 md:divide-black/[0.06]">
        {features.map((feature, index) => (
          <article
            key={`${feature.title}-${index}`}
            className="group px-6 py-8 text-left transition-luxury sm:px-8 sm:py-9 md:px-10 md:py-11 md:hover:bg-[var(--color-light)]/55"
          >
            <p className="text-accent-deep text-[11px] font-bold tracking-[0.22em]">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h4 className="mt-2 text-balance text-[1.05rem] font-bold leading-[1.35] tracking-tight text-[var(--color-dark)] sm:text-[1.1rem]">
              {feature.title}
            </h4>
            <p className="text-muted mt-2.5 font-[family-name:var(--font-body)] text-[15px] leading-relaxed md:max-w-[28ch]">
              {feature.desc}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
