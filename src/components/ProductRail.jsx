import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';
import RevealSection from './RevealSection';

export default function ProductRail({ title, categorySlug, products }) {
  const railRef = useRef(null);

  const scrollRail = (delta) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <RevealSection className="tz-container mt-12">
      <div className="flex items-center justify-between gap-3 mb-5">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-ink tracking-tight">
          {title}
        </h2>
        <div className="flex items-center gap-2">
          <Link
            to={`/category/${categorySlug}`}
            className="min-h-[44px] px-3 inline-flex items-center text-sm font-bold text-action hover:text-primary transition-colors"
          >
            See all
          </Link>
          <div className="hidden sm:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollRail(-650)}
              className="w-11 h-11 rounded-[12px] bg-white border border-borderWarm flex items-center justify-center text-ink hover:border-primary hover:text-primary transition-colors"
              aria-label={`Scroll ${title} left`}
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={2.2} />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(650)}
              className="w-11 h-11 rounded-[12px] bg-white border border-borderWarm flex items-center justify-center text-ink hover:border-primary hover:text-primary transition-colors"
              aria-label={`Scroll ${title} right`}
            >
              <ChevronRight className="w-5 h-5" strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={railRef}
        className="flex gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory tz-no-scrollbar pb-2"
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            className="snap-start shrink-0 w-[162px] sm:w-[215px]"
          />
        ))}
      </div>
    </RevealSection>
  );
}
