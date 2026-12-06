"use client";

import Link from "next/link";

import {
  FormInput,
  FormLabel,
  FormSelect,
  FormSubmitButton,
  FormTextarea,
} from "@/components/site/luxury-form-fields";
import { SocialIcon } from "@/components/site/SocialIcon";
import { AccentDivider } from "@/components/ui/accent-divider";

type ContactCopy = {
  eyebrow: string;
  heading: string;
  contactHeading: string;
  followHeading: string;
  whatsappText: string;
  serviceOptions: string[];
};

type ContactProps = {
  copy: ContactCopy;
  email: string;
  phones: { href: string; display: string }[];
  socials: { icon: string; href: string; label?: string }[];
  whatsappHref: string;
};

export function ContactPageClient({
  copy,
  email,
  phones,
  socials,
  whatsappHref,
}: ContactProps) {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "");
    const body = [
      `Name: ${name}`,
      `Email: ${String(fd.get("email") ?? "")}`,
      `Project location (city): ${String(fd.get("city") ?? "")}`,
      `Mobile: ${String(fd.get("mobile") ?? "")}`,
      `Service needed: ${String(fd.get("service") ?? "")}`,
      `Area (m²): ${String(fd.get("area") ?? "")}`,
      "",
      String(fd.get("message") ?? ""),
    ].join("\n");

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      `Website inquiry — ${name || "Contact"}`
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="bg-white section-y">
      <div className="container-site max-w-6xl">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <aside className="text-center lg:col-span-4 lg:text-left">
            <p className="text-muted text-xs font-bold tracking-[0.28em] uppercase">
              {copy.eyebrow}
            </p>
            <h2 className="text-balance mt-4 text-2xl font-bold tracking-tight md:text-[1.75rem]">
              {copy.heading}
            </h2>
            <div className="mt-8 flex justify-center lg:justify-start">
              <AccentDivider className="!mx-0" />
            </div>

            <div className="mt-12 space-y-10">
              <div>
                <h3 className="text-dark/70 mb-4 text-xs font-bold tracking-[0.2em] uppercase">
                  {copy.contactHeading}
                </h3>
                <ul className="font-[family-name:var(--font-body)] space-y-3 text-[15px]">
                  {phones.map((phone) => (
                    <li key={phone.href}>
                      <a
                        href={phone.href}
                        className="text-dark hover:text-[var(--color-accent-deep)] transition-luxury"
                      >
                        {phone.display}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={`mailto:${email}`}
                      className="text-dark font-semibold hover:text-[var(--color-accent-deep)] transition-luxury"
                    >
                      {email}
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-dark/70 mb-4 text-xs font-bold tracking-[0.2em] uppercase">
                  {copy.followHeading}
                </h3>
                <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
                  {socials.slice(0, 5).map((s) => (
                    <a
                      key={s.icon}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-dark/12 text-dark/55 hover:border-[var(--color-accent)] hover:text-dark flex h-10 w-10 items-center justify-center rounded-full border transition-luxury"
                      aria-label={s.label ?? s.icon}
                    >
                      <SocialIcon name={s.icon} />
                    </a>
                  ))}
                </div>
              </div>

              <p className="text-muted font-[family-name:var(--font-body)] text-sm leading-relaxed">
                Prefer WhatsApp?{" "}
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-deep hover:text-primary font-semibold transition-luxury"
                >
                  {copy.whatsappText}
                </a>
              </p>
            </div>
          </aside>

          <div className="border-black/[0.06] pt-2 lg:col-span-8 lg:border-l lg:pt-0 lg:pl-14 xl:pl-20">
            <form
              onSubmit={handleSubmit}
              className="font-[family-name:var(--font-body)] space-y-8"
            >
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <FormLabel htmlFor="name">Name</FormLabel>
                  <FormInput
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <FormLabel htmlFor="email">Email</FormLabel>
                  <FormInput
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <FormLabel htmlFor="city">Project location</FormLabel>
                  <FormInput
                    id="city"
                    name="city"
                    placeholder="City"
                    autoComplete="address-level2"
                  />
                </div>
                <div>
                  <FormLabel htmlFor="mobile">Mobile</FormLabel>
                  <FormInput
                    id="mobile"
                    name="mobile"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+961 …"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <FormLabel htmlFor="service">Service needed</FormLabel>
                  <FormSelect
                    id="service"
                    name="service"
                    options={copy.serviceOptions}
                  />
                </div>
                <div>
                  <FormLabel htmlFor="area">Area (m²)</FormLabel>
                  <FormInput
                    id="area"
                    name="area"
                    placeholder="e.g. 120"
                    inputMode="numeric"
                  />
                </div>
              </div>

              <div>
                <FormLabel htmlFor="message">Tell us about your project</FormLabel>
                <FormTextarea
                  id="message"
                  name="message"
                  placeholder="Scope, timeline, style references…"
                />
              </div>

              <p className="text-muted text-xs leading-relaxed">
                Submit opens your email app with this message addressed to{" "}
                <Link
                  href={`mailto:${email}`}
                  className="text-accent-deep hover:text-primary font-semibold transition-luxury"
                >
                  {email}
                </Link>
                . Attach references or plans in your email client if needed.
              </p>

              <FormSubmitButton>Send message</FormSubmitButton>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
