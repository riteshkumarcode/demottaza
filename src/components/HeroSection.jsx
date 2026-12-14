import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES, PROMO_CARDS } from '../data/products';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import SmartImage from './SmartImage';

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || paused) return undefined;
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(id);
  }, [reducedMotion, paused]);

  const goPrev = () => {
    setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setActive((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section className="tz-container pt-6" aria-label="Featured promotions">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: 2/3 width Hero Slider */}
        <div
          className="lg:col-span-8 relative rounded-[24px] overflow-hidden shadow-sm min-h-[380px] sm:min-h-[420px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          role="region"
          aria-roledescription="carousel"
          aria-label="Taazamati highlights"
        >
          <div
            className="flex h-full tz-hero-track"
            style={{ transform: `translate3d(-${active * 100}%, 0, 0)` }}
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isCurrent = idx === active;
              const HeadingTag = idx === 0 ? 'h1' : 'h2';

              return (
                <div
                  key={slide.id}
                  className={`w-full shrink-0 ${slide.bgClass} relative flex flex-col md:flex-row items-center justify-between p-6 sm:p-10 pb-14 gap-6`}
                  aria-hidden={!isCurrent}
                >
                  {/* Slide Text */}
                  <div
                    className={`relative z-10 max-w-md tz-hero-text ${
                      isCurrent ? 'tz-hero-text-active' : ''
                    }`}
                  >
                    <span
                      className={`inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4 ${slide.badgeClass}`}
                    >
                      {slide.badge}
                    </span>
                    <HeadingTag
                      className={`font-heading font-extrabold text-3xl sm:text-4xl lg:text-[42px] leading-[1.1] tracking-tight ${slide.textClass}`}
                    >
                      {slide.heading}
                    </HeadingTag>
                    <p className={`mt-3 text-sm sm:text-base leading-relaxed ${slide.subClass}`}>
                      {slide.sub}
                    </p>
                    <div className="mt-6">
                      <Link
                        to={slide.ctaTo}
                        tabIndex={isCurrent ? 0 : -1}
                        className={`inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-[12px] font-bold text-sm transition-all ${slide.ctaClass}`}
                      >
                        <span>{slide.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" strokeWidth={2.4} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  {/* Slide Image */}
                  <div className="relative z-10 w-full md:w-[46%] max-w-[340px] shrink-0">
                    <div className="tz-hero-float aspect-[16/10] md:aspect-[4/3] rounded-[18px] overflow-hidden shadow-lg bg-black/10">
                      <SmartImage
                        src={slide.image}
                        alt={slide.imageAlt}
                        width={1600}
                        height={900}
                        lazy={idx !== 0}
                        tint={slide.tint}
                        darkPlaceholder={idx !== 1}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Prev / Next Arrows */}
          <div className="absolute bottom-4 right-5 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              className="w-11 h-11 rounded-full bg-black/25 hover:bg-black/40 text-white backdrop-blur-sm flex items-center justify-center transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={2.4} />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="w-11 h-11 rounded-full bg-black/25 hover:bg-black/40 text-white backdrop-blur-sm flex items-center justify-center transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={2.4} />
            </button>
          </div>

          {/* Dots */}
          <div
            className="absolute bottom-5 left-6 sm:left-10 z-20 flex items-center gap-2"
            role="tablist"
            aria-label="Choose slide"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isCurrent = idx === active;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Go to slide ${idx + 1}: ${slide.heading}`}
                  onClick={() => setActive(idx)}
                  className="min-h-[44px] px-1 flex items-center focus:outline-none"
                >
                  <span
                    className={`block h-2.5 rounded-full transition-all duration-300 ${
                      isCurrent ? 'w-8 bg-turmeric' : 'w-2.5 bg-white/50 hover:bg-white/80'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* 4px Yellow Progress Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20 z-20">
            {!reducedMotion && (
              <div
                key={active}
                className={`h-full bg-turmeric tz-hero-progress ${
                  paused ? 'tz-hero-progress-paused' : ''
                }`}
              />
            )}
          </div>
        </div>

        {/* Right: 2 Stacked Promo Cards */}
        <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
          {PROMO_CARDS.map((card) => (
            <Link
              key={card.id}
              to={card.to}
              className={`group ${card.bgClass} border border-borderWarm rounded-[24px] p-5 flex items-center justify-between gap-4 overflow-hidden hover:shadow-md transition-shadow min-h-[180px]`}
            >
              <div className="flex flex-col justify-between h-full min-w-0">
                <div>
                  {card.pill && (
                    <span className="inline-block bg-primary text-turmeric text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-2">
                      {card.pill}
                    </span>
                  )}
                  <h2 className="font-heading font-extrabold text-xl text-ink leading-tight">
                    {card.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-muted mt-1">{card.subtitle}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary group-hover:text-action transition-colors">
                  <span>Explore</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>

              <div className="w-28 sm:w-32 aspect-[4/3] rounded-[16px] overflow-hidden shrink-0 shadow-sm">
                <SmartImage
                  src={card.image}
                  alt={card.imageAlt}
                  width={800}
                  height={600}
                  tint={card.tint}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
