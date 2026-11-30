interface PageBannerProps {
  kicker: string;
  title: string;
  subtitle: string;
}

export function PageBanner({ kicker, title, subtitle }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#541B2B] pb-16 pt-28 text-[#FFF9F0] sm:pb-20 sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, #C9A45C 0%, transparent 45%), radial-gradient(circle at 80% 80%, #C9A45C 0%, transparent 40%)',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.22em] text-[#C9A45C] uppercase">{kicker}</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-tight text-[#FFF9F0] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#EDE2D2]/90 sm:text-base">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
