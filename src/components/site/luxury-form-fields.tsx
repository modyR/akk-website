import type { HTMLAttributes } from "react";

import { cn } from "@/lib/cn";

const labelClass =
  "text-dark/70 mb-2.5 block text-[13px] font-medium tracking-[0.04em]";

const controlClass =
  "w-full border-0 border-b border-black/10 bg-transparent py-3.5 font-[family-name:var(--font-body)] text-[15px] text-dark transition-luxury placeholder:text-muted/45 focus:border-[var(--color-primary)] focus:outline-none md:text-base";

export function FormLabel({
  htmlFor,
  children,
  className,
}: {
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label htmlFor={htmlFor} className={cn(labelClass, className)}>
      {children}
    </label>
  );
}

export function FormInput({
  id,
  name,
  type = "text",
  required,
  placeholder,
  autoComplete,
  inputMode,
}: {
  id: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
}) {
  return (
    <input
      id={id}
      name={name}
      type={type}
      required={required}
      placeholder={placeholder}
      autoComplete={autoComplete}
      inputMode={inputMode}
      className={controlClass}
    />
  );
}

export function FormTextarea({
  id,
  name,
  rows = 5,
  placeholder,
}: {
  id: string;
  name: string;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <textarea
      id={id}
      name={name}
      rows={rows}
      placeholder={placeholder}
      className={cn(controlClass, "resize-y min-h-[7rem]")}
    />
  );
}

export function FormSelect({
  id,
  name,
  placeholder = "Select a service",
  options = [],
}: {
  id: string;
  name: string;
  placeholder?: string;
  options?: string[];
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={name}
        defaultValue=""
        className={cn(
          controlClass,
          "cursor-pointer appearance-none pr-10 text-dark"
        )}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <span
        className="pointer-events-none absolute right-0 bottom-4 text-dark/40"
        aria-hidden
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </span>
    </div>
  );
}

export function FormSubmitButton({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="submit"
      className={cn(
        "border-dark text-dark hover:border-accent-deep w-full border-2 bg-transparent py-4 text-sm font-bold tracking-[0.22em] transition-luxury",
        "hover:bg-dark hover:text-white focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:outline-none",
        className
      )}
    >
      {children}
    </button>
  );
}
