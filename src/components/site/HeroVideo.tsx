export function HeroVideo({ videoUrl }: { videoUrl: string }) {
  return (
    <section
      className="relative flex w-full items-center justify-center overflow-hidden bg-dark lg:h-screen lg:max-h-[960px]"
      aria-label="AKKAWI architecture showcase"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="block h-auto max-h-[min(78vh,720px)] w-full object-contain object-center sm:max-h-[min(85vh,820px)] lg:absolute lg:inset-0 lg:h-full lg:w-full lg:max-h-none lg:object-cover"
      >
        <source src={videoUrl} type="video/mp4" />
      </video>
    </section>
  );
}
