import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/products';
import SmartImage from './SmartImage';

export default function CategoryGrid() {
  return (
    <section className="tz-container mt-8 sm:mt-12" aria-labelledby="shop-by-category-heading">
      <div className="flex items-center justify-between mb-4 sm:mb-5">
        <h2
          id="shop-by-category-heading"
          className="font-heading font-extrabold text-xl sm:text-2xl text-ink tracking-tight"
        >
          Shop by category
        </h2>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5 sm:gap-4">
        {CATEGORIES.map((cat, idx) => (
          <Link
            key={cat.slug}
            to={`/category/${cat.slug}`}
            style={{ animationDelay: `${idx * 45}ms` }}
            className="tz-stagger-tile group bg-cardBg border border-borderWarm rounded-[16px] sm:rounded-[18px] p-2.5 sm:p-3.5 flex flex-col items-center text-center transition-transform duration-200 hover:-translate-y-1 hover:shadow-md min-h-[44px]"
          >
            <div
              className="w-full aspect-square rounded-[12px] sm:rounded-[14px] overflow-hidden mb-2 sm:mb-3"
              style={{ backgroundColor: cat.tint }}
            >
              <SmartImage
                src={cat.image}
                alt={`${cat.name} organic collection`}
                width={400}
                height={400}
                tint={cat.tint}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span className="font-heading font-bold text-xs sm:text-sm text-ink leading-snug group-hover:text-primary transition-colors">
              {cat.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
