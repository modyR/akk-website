import { AccentDivider } from "@/components/ui/accent-divider";

import type { Pillar } from "@/lib/data";

function PillarBlock({
  title,
  body,
  list,
}: {
  title: string;
  body?: readonly string[];
  list?: readonly string[];
}) {
  return (
    <article className="flex flex-col">
      <h3 className="text-dark mb-8 text-sm font-bold tracking-[0.24em] uppercase">
        {title}
      </h3>
      <div className="bg-accent mb-8 h-px w-10" aria-hidden />

      {body && (
        <div className="font-[family-name:var(--font-body)] text-muted space-y-5 text-[15px] leading-[1.85] md:text-base">
          {body.map((paragraph) => (
            <p key={paragraph} className="text-balance">
              {paragraph}
            </p>
          ))}
        </div>
      )}

      {list && (
        <ul className="font-[family-name:var(--font-body)] text-muted space-y-5 text-[15px] leading-[1.85] md:text-base">
          {list.map((item) => (
            <li key={item} className="text-balance">
              {item}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export function VisionMissionValues({
  pillars,
  heading = "Vision, mission & values",
}: {
  pillars: Pillar[];
  heading?: string;
}) {
  return (
    <section
      className="border-y border-black/[0.06] bg-white py-20 md:py-28"
      aria-labelledby="pillars-heading"
    >
      <div className="container-site max-w-6xl">
        <header className="mb-16 text-center md:mb-20">
          <h2
            id="pillars-heading"
            className="text-2xl font-light tracking-[0.06em] md:text-3xl"
          >
            {heading}
          </h2>
          <div className="mt-8 flex justify-center">
            <AccentDivider />
          </div>
        </header>

        <div className="grid grid-cols-1 gap-14 md:grid-cols-3 md:gap-0">
          {pillars.map((pillar, i) => (
            <div
              key={pillar.title}
              className={
                i > 0
                  ? "md:border-dark/10 border-t border-black/[0.06] pt-14 md:border-t-0 md:border-l md:pt-0 md:pl-10 lg:pl-14"
                  : "md:pr-10 lg:pr-14"
              }
            >
              <PillarBlock
                title={pillar.title}
                body={pillar.body}
                list={pillar.list}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
