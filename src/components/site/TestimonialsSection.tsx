"use client";

import { motion } from "framer-motion";

import { AccentDivider } from "@/components/ui/accent-divider";
import { cn } from "@/lib/cn";

export type TestimonialItem = {
  quote: string;
  author: string;
};

const ease = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
};

function QuoteMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "text-accent/35 font-serif text-6xl leading-none select-none md:text-7xl",
        className
      )}
      aria-hidden
    >
      &ldquo;
    </span>
  );
}

export function TestimonialsSection({
  testimonials,
  eyebrow = "Client voices",
  heading = "What our clients say",
}: {
  testimonials: TestimonialItem[];
  eyebrow?: string;
  heading?: string;
}) {
  return (
    <section className="bg-light section-y" aria-labelledby="testimonials-heading">
      <div className="container-site max-w-6xl">
        <div className="mb-12 text-center md:mb-16">
          <p className="text-muted mb-3 text-xs font-bold tracking-[0.32em] uppercase">
            {eyebrow}
          </p>
          <h2
            id="testimonials-heading"
            className="text-2xl font-bold tracking-tight md:text-3xl"
          >
            {heading}
          </h2>
          <div className="mt-6 flex justify-center">
            <AccentDivider />
          </div>
        </div>

        <motion.div
          className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-8% 0px" }}
        >
          {testimonials.map((t, index) => (
            <motion.figure
              key={t.author}
              variants={item}
              className={cn(
                "group relative flex flex-col rounded-[var(--radius-card)] border border-black/[0.06] bg-white p-6 shadow-card transition-[box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-card-hover sm:p-8",
                index === 0 && "md:col-span-2 md:flex-row md:items-center md:gap-10"
              )}
            >
              <QuoteMark
                className={cn(
                  "absolute top-4 left-5 sm:top-5 sm:left-6",
                  index === 0 && "md:relative md:top-0 md:left-0 md:shrink-0"
                )}
              />

              <div
                className={cn(
                  "relative pt-10",
                  index === 0 && "md:pt-0 md:flex-1"
                )}
              >
                <blockquote className="text-balance">
                  <p className="font-[family-name:var(--font-body)] text-base leading-relaxed text-dark/85 italic md:text-lg">
                    {t.quote}
                  </p>
                </blockquote>

                <figcaption className="border-accent/25 mt-6 border-t pt-5 sm:mt-8">
                  <cite className="text-accent-deep text-xs font-bold tracking-[0.22em] not-italic uppercase">
                    {t.author}
                  </cite>
                </figcaption>
              </div>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
