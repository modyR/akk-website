/**
 * Route-level loading UI for the marketing site — minimal layout shift.
 */
export default function SiteLoading() {
  return (
    <div className="bg-light flex min-h-[50vh] flex-col items-center justify-center px-4 py-24">
      <div
        className="border-accent/30 border-t-accent h-10 w-10 animate-spin rounded-full border-2 border-solid border-r-transparent"
        role="status"
        aria-label="Loading"
      />
      <p className="text-muted mt-6 text-xs font-semibold tracking-[0.28em] uppercase">
        Loading
      </p>
    </div>
  );
}
