"use client";

import {
  FormInput,
  FormLabel,
  FormSubmitButton,
  FormTextarea,
} from "@/components/site/luxury-form-fields";

type CareersCopy = {
  applyEyebrow: string;
  applyHeading: string;
};

type CareersPageClientProps = {
  jobTitle: string;
  content: string;
  copy: CareersCopy;
  email: string;
};

export function CareersPageClient({
  jobTitle,
  content,
  copy,
  email,
}: CareersPageClientProps) {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "");
    const body = [
      `Full Name: ${name}`,
      `Email: ${String(fd.get("email") ?? "")}`,
      `Phone: ${String(fd.get("phone") ?? "")}`,
      "",
      "CV / attachments:",
      String(fd.get("cv_note") ?? "") || "(Describe CV filename if attaching manually)",
      "",
      "Portfolio:",
      String(fd.get("portfolio_note") ?? "") ||
        "(Describe portfolio link or attachment)",
    ].join("\n");

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      `Careers application — ${name || "Applicant"}`
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <>
      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="mb-10 text-center text-xl font-bold md:text-2xl">
            {jobTitle}
          </h2>
          <div className="font-[family-name:var(--font-body)] text-dark/85 space-y-2 whitespace-pre-line leading-relaxed">
            {content}
          </div>
        </div>
      </section>

      <section className="bg-light pb-20 md:pb-28">
        <div className="mx-auto max-w-xl px-4">
          <div className="mb-8 text-center">
            <p className="text-muted text-sm font-bold tracking-[0.25em] uppercase">
              {copy.applyEyebrow}
            </p>
            <p className="mt-2 text-lg font-bold">{copy.applyHeading}</p>
          </div>
          <form
            onSubmit={handleSubmit}
            className="bg-white font-[family-name:var(--font-body)] space-y-5 p-8 shadow-sm"
          >
            <CareerField label="Full Name" name="name" required />
            <CareerField label="Email" name="email" type="email" required />
            <CareerField label="Phone Number" name="phone" type="tel" />
            <div>
              <label className="mb-1 block text-xs font-bold tracking-wide uppercase">
                CV (describe attachment)
              </label>
              <textarea
                name="cv_note"
                rows={2}
                placeholder="e.g. CV.pdf attached via email after send"
                className="border-dark/20 focus:border-primary w-full resize-y border px-4 py-3 text-sm outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold tracking-wide uppercase">
                Portfolio (link or attachment note)
              </label>
              <textarea
                name="portfolio_note"
                rows={2}
                className="border-dark/20 focus:border-primary w-full resize-y border px-4 py-3 text-sm outline-none"
              />
            </div>
            <p className="text-muted text-xs leading-relaxed">
              Submit opens your mail client to <strong>{email}</strong>. Attach
              CV and portfolio files in your email client before sending.
            </p>
            <button
              type="submit"
              className="bg-dark hover:bg-dark/90 w-full py-4 text-sm font-bold tracking-widest text-white transition-colors"
            >
              APPLY
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

function CareerField({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1 block text-xs font-bold tracking-wide uppercase">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="border-dark/20 focus:border-primary w-full border px-4 py-3 outline-none"
      />
    </div>
  );
}
