interface PageHeroProps {
  kicker: string;
  title: string;
  subtitle: string;
  maxWidth?: '5xl' | '7xl';
}

export function PageHero({ kicker, title, subtitle, maxWidth = '5xl' }: PageHeroProps) {
  const containerWidth = maxWidth === '7xl' ? 'max-w-7xl' : 'max-w-5xl';

  return (
    <section className="architectural-hero-bg relative overflow-hidden border-b border-white/10 py-14 text-white sm:py-16">
      <div className={`mx-auto ${containerWidth} px-4 sm:px-6 lg:px-8`}>
        <p className="hero-enter-1 text-xs font-semibold tracking-widest text-[#E0B85C] uppercase">
          {kicker}
        </p>
        <h1 className="hero-enter-2 mt-3 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        <div
          className="hero-rule-animate mt-4 h-[2px] w-20 bg-[#C89B3C]"
          aria-hidden="true"
        />
        <p className="hero-enter-3 mt-4 max-w-2xl text-base leading-relaxed text-stone-200 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
