import { Sparkles } from 'lucide-react';
import { getDealProducts } from '../data/products';
import { useCountdown } from '../hooks/useCountdown';
import ProductCard from './ProductCard';
import RevealSection from './RevealSection';

export default function DealOfTheDay() {
  const { hours, minutes, seconds } = useCountdown();
  const deals = getDealProducts();

  return (
    <RevealSection className="tz-container mt-14" aria-labelledby="deal-of-day-heading">
      <div className="bg-primary rounded-[24px] p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-turmeric mb-2">
              <Sparkles className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
              <span>Limited daily offer</span>
            </span>
            <h2
              id="deal-of-day-heading"
              className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight"
            >
              Deal of the day
            </h2>
          </div>

          <div className="flex items-center gap-2" aria-label="Time left until midnight">
            <span className="text-xs font-semibold text-white/80 mr-1">Ends in</span>
            {[
              { value: hours, label: 'HRS' },
              { value: minutes, label: 'MIN' },
              { value: seconds, label: 'SEC' },
            ].map((box, idx) => (
              <div key={box.label} className="flex items-center gap-2">
                <div className="bg-turmeric text-ink rounded-[10px] px-3 py-1.5 min-w-[52px] text-center shadow-sm">
                  <span className="block font-heading font-extrabold text-lg leading-none tabular-nums">
                    {box.value}
                  </span>
                  <span className="block text-[10px] font-bold tracking-wider opacity-80 mt-0.5">
                    {box.label}
                  </span>
                </div>
                {idx < 2 && (
                  <span className="text-turmeric font-extrabold text-lg" aria-hidden="true">
                    :
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory tz-no-scrollbar gap-3 pb-1 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible">
          {deals.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              dealMode
              className="snap-start shrink-0 w-[235px] sm:w-auto"
            />
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
