import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpDown, ChevronRight, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, PRODUCTS, getCategoryBySlug } from '../data/products';
import ProductCard from '../components/ProductCard';
import SmartImage from '../components/SmartImage';

const PRICE_FILTERS = [
  { id: 'all', label: 'All prices' },
  { id: 'under-100', label: 'Under ₹100' },
  { id: '100-250', label: '₹100 – ₹250' },
  { id: 'above-250', label: '₹250+' },
];

const PACK_FILTERS = [
  { id: 'all', label: 'All pack sizes' },
  { id: 'small', label: 'Small (≤ 100 g / pcs)' },
  { id: 'medium', label: 'Medium (200–500 g)' },
  { id: 'large', label: 'Family (1 kg / 1 L)' },
];

function classifyPackSize(unit) {
  const lower = unit.toLowerCase();
  if (lower.includes('1 kg') || lower.includes('1 l') || lower.includes('2 l')) return 'large';
  if (lower.includes('200 g') || lower.includes('250 g') || lower.includes('500 g')) return 'medium';
  return 'small';
}

export default function CategoryPage() {
  const { slug } = useParams();
  const category = getCategoryBySlug(slug) || CATEGORIES[0];

  const [activeSub, setActiveSub] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const [packFilter, setPackFilter] = useState('all');
  const [sortBy, setSortBy] = useState('relevance');
  const [showPackMenu, setShowPackMenu] = useState(false);
  const [showPriceMenu, setShowPriceMenu] = useState(false);

  useEffect(() => {
    setActiveSub('all');
    setPriceFilter('all');
    setPackFilter('all');
    setSortBy('relevance');
  }, [slug]);

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.filter((p) => p.category === category.slug);

    if (activeSub !== 'all') {
      list = list.filter((p) => p.subcategory === activeSub);
    }

    if (priceFilter === 'under-100') {
      list = list.filter((p) => p.price < 100);
    } else if (priceFilter === '100-250') {
      list = list.filter((p) => p.price >= 100 && p.price <= 250);
    } else if (priceFilter === 'above-250') {
      list = list.filter((p) => p.price > 250);
    }

    if (packFilter !== 'all') {
      list = list.filter((p) => classifyPackSize(p.unit) === packFilter);
    }

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      sorted.sort((a, b) => (a.newestRank ?? 99) - (b.newestRank ?? 99));
    }

    return sorted;
  }, [category.slug, activeSub, priceFilter, packFilter, sortBy]);

  const activeSubObj =
    category.subcategories.find((s) => s.slug === activeSub) || category.subcategories[0];

  return (
    <div className="tz-container py-6 pb-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted mb-5">
        <Link to="/" className="hover:text-primary font-medium py-1">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="text-ink font-semibold">{category.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: Sub-categories */}
        <aside
          aria-label="Sub-categories"
          className="lg:col-span-3 bg-cardBg border border-borderWarm rounded-[18px] p-3 lg:sticky lg:top-24"
        >
          <p className="font-heading font-bold text-xs uppercase tracking-wider text-muted px-2.5 pt-1 pb-2">
            Sub-categories
          </p>
          <ul className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible tz-no-scrollbar pb-1 lg:pb-0">
            {category.subcategories.map((sub) => {
              const isActive = sub.slug === activeSub;
              return (
                <li key={sub.slug} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveSub(sub.slug)}
                    className={`w-full flex items-center gap-3 p-2.5 rounded-[12px] text-left transition-colors min-h-[52px] border ${
                      isActive
                        ? 'bg-organicBg border-primary text-primary font-bold'
                        : 'bg-transparent border-transparent text-ink hover:bg-pageBg font-medium'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-[10px] overflow-hidden shrink-0 bg-pageBg border border-borderWarm">
                      <SmartImage
                        src={sub.image}
                        alt={sub.name}
                        width={80}
                        height={80}
                        tint={category.tint}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-sm whitespace-nowrap lg:whitespace-normal leading-tight">
                      {sub.name}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Right: Header, Filters, Sort & Responsive Grid */}
        <section className="lg:col-span-9 min-w-0">
          <div className="bg-cardBg border border-borderWarm rounded-[18px] p-4 sm:p-5 mb-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink tracking-tight">
                  {activeSub === 'all' ? category.name : activeSubObj?.name}
                </h1>
                <p className="text-sm text-muted mt-0.5">
                  {filteredProducts.length}{' '}
                  {filteredProducts.length === 1 ? 'product' : 'products'}
                </p>
              </div>

              {/* Sort Select */}
              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-4 h-4 text-muted shrink-0" aria-hidden="true" />
                <label htmlFor="tz-sort-select" className="text-xs font-semibold text-muted">
                  Sort
                </label>
                <select
                  id="tz-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="min-h-[44px] px-3 pr-8 rounded-[12px] bg-pageBg border border-borderWarm text-sm font-semibold text-ink focus:outline-none focus:border-primary"
                >
                  <option value="relevance">Relevance</option>
                  <option value="price-asc">Price low→high</option>
                  <option value="price-desc">Price high→low</option>
                  <option value="newest">Newest</option>
                </select>
              </div>
            </div>

            {/* Filter Pills */}
            <div className="mt-4 pt-3 border-t border-borderWarm flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-muted mr-1">
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                Filters:
              </span>

              {/* Pack Size Filter Pill */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowPackMenu((v) => !v);
                    setShowPriceMenu(false);
                  }}
                  className={`min-h-[44px] px-4 rounded-full text-xs font-bold border transition-colors ${
                    packFilter !== 'all'
                      ? 'bg-primary text-white border-primary'
                      : 'bg-pageBg text-ink border-borderWarm hover:border-primary'
                  }`}
                >
                  Pack size
                  {packFilter !== 'all'
                    ? `: ${PACK_FILTERS.find((f) => f.id === packFilter)?.label}`
                    : ''}
                </button>
                {showPackMenu && (
                  <div className="absolute left-0 mt-1.5 w-52 bg-white border border-borderWarm rounded-[14px] shadow-lg p-2 z-30">
                    {PACK_FILTERS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setPackFilter(opt.id);
                          setShowPackMenu(false);
                        }}
                        className={`w-full text-left px-3 py-2.5 rounded-[10px] text-xs font-semibold min-h-[40px] ${
                          packFilter === opt.id
                            ? 'bg-organicBg text-primary font-bold'
                            : 'text-ink hover:bg-pageBg'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Price Filter Pill */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowPriceMenu((v) => !v);
                    setShowPackMenu(false);
                  }}
                  className={`min-h-[44px] px-4 rounded-full text-xs font-bold border transition-colors ${
                    priceFilter !== 'all'
                      ? 'bg-primary text-white border-primary'
                      : 'bg-pageBg text-ink border-borderWarm hover:border-primary'
                  }`}
                >
                  Price
                  {priceFilter !== 'all'
                    ? `: ${PRICE_FILTERS.find((f) => f.id === priceFilter)?.label}`
                    : ''}
                </button>
                {showPriceMenu && (
                  <div className="absolute left-0 mt-1.5 w-48 bg-white border border-borderWarm rounded-[14px] shadow-lg p-2 z-30">
                    {PRICE_FILTERS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setPriceFilter(opt.id);
                          setShowPriceMenu(false);
                        }}
                        className={`w-full text-left px-3 py-2.5 rounded-[10px] text-xs font-semibold min-h-[40px] ${
                          priceFilter === opt.id
                            ? 'bg-organicBg text-primary font-bold'
                            : 'text-ink hover:bg-pageBg'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {(packFilter !== 'all' || priceFilter !== 'all' || activeSub !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setPackFilter('all');
                    setPriceFilter('all');
                    setActiveSub('all');
                  }}
                  className="min-h-[44px] px-3 text-xs font-bold text-brownAccent hover:underline"
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {/* Product Grid (minmax 180px) */}
          {filteredProducts.length === 0 ? (
            <div className="bg-cardBg border border-borderWarm rounded-[18px] p-10 text-center">
              <p className="font-heading font-bold text-lg text-ink">
                No organic products match these filters yet
              </p>
              <p className="text-sm text-muted mt-1">
                Try clearing your filters or browse our spices, fruits, dry fruits, and cold-pressed
                oils.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link
                  to="/category/spices"
                  className="min-h-[44px] px-5 inline-flex items-center rounded-[12px] bg-primary text-white text-sm font-bold hover:bg-action"
                >
                  Browse Spices
                </Link>
                <Link
                  to="/category/fruits"
                  className="min-h-[44px] px-5 inline-flex items-center rounded-[12px] bg-pageBg border border-borderWarm text-ink text-sm font-bold hover:border-primary"
                >
                  Browse Fresh Fruits
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-[repeat(auto-fill,minmax(180px,1fr))]">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
