import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, Clock, Leaf, Minus, Plus, ShieldCheck } from 'lucide-react';
import { PRODUCTS, getCategoryBySlug, getProductById } from '../data/products';
import { makeCartKey, useCart } from '../context/CartContext';
import SmartImage from '../components/SmartImage';
import ProductCard from '../components/ProductCard';
import RevealSection from '../components/RevealSection';

const BENEFIT_TILES = [
  {
    icon: Leaf,
    title: '100% Organic',
    sub: 'Grown without synthetic chemicals',
  },
  {
    icon: Clock,
    title: 'Delivery in [X] hours',
    sub: 'Packed fresh for your order',
  },
  {
    icon: ShieldCheck,
    title: 'Quality checked',
    sub: 'Certification: [Certification]',
  },
];

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = getProductById(id) || PRODUCTS[0];
  const category = getCategoryBySlug(product.category);

  const defaultPackIndex = Math.max(
    0,
    product.packSizes.findIndex((p) => p.unit === product.unit)
  );
  const [selectedPackIdx, setSelectedPackIdx] = useState(defaultPackIndex);
  const [activeThumb, setActiveThumb] = useState(0);

  const { addItem, updateQty, getItemQty } = useCart();

  useEffect(() => {
    const idx = Math.max(
      0,
      product.packSizes.findIndex((p) => p.unit === product.unit)
    );
    setSelectedPackIdx(idx);
    setActiveThumb(0);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [product.id]);

  const activePack = product.packSizes[selectedPackIdx] || {
    unit: product.unit,
    price: product.price,
  };
  const qty = getItemQty(product.id, activePack.unit);
  const cartKey = makeCartKey(product.id, activePack.unit);

  const thumbnails = [
    { label: 'Front view', scaleClass: 'scale-100' },
    { label: 'Close-up texture', scaleClass: 'scale-110' },
    { label: 'Pack detail', scaleClass: 'scale-105 -rotate-1' },
  ];

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).slice(0, 4);

  return (
    <div className="tz-container py-6 pb-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted mb-6">
        <Link to="/" className="hover:text-primary font-medium py-1">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        {category && (
          <>
            <Link to={`/category/${category.slug}`} className="hover:text-primary font-medium py-1">
              {category.name}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </>
        )}
        <span className="text-ink font-semibold">{product.name}</span>
      </nav>

      {/* Main Product Panel */}
      <div className="bg-cardBg border border-borderWarm rounded-[24px] p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Large Image + 3 Thumbnails */}
        <div className="lg:col-span-6">
          <div
            className="aspect-square rounded-[18px] overflow-hidden border border-borderWarm"
            style={{ backgroundColor: product.tint }}
          >
            <SmartImage
              src={product.image}
              alt={`${product.name} — ${thumbnails[activeThumb].label}`}
              width={800}
              height={800}
              lazy={false}
              tint={product.tint}
              className={`w-full h-full object-cover transition-transform duration-300 ${thumbnails[activeThumb].scaleClass}`}
            />
          </div>

          <div className="grid grid-cols-3 gap-3 mt-4">
            {thumbnails.map((thumb, idx) => (
              <button
                key={thumb.label}
                type="button"
                onClick={() => setActiveThumb(idx)}
                className={`aspect-square rounded-[14px] overflow-hidden border-2 transition-colors min-h-[44px] ${
                  activeThumb === idx
                    ? 'border-primary ring-2 ring-primary/20'
                    : 'border-borderWarm hover:border-primary/50'
                }`}
                style={{ backgroundColor: product.tint }}
                aria-label={`View ${thumb.label}`}
                aria-pressed={activeThumb === idx}
              >
                <SmartImage
                  src={product.image}
                  alt={`${product.name} thumbnail ${idx + 1}`}
                  width={200}
                  height={200}
                  tint={product.tint}
                  className={`w-full h-full object-cover ${thumb.scaleClass}`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Info, Pack Sizes, Add to Cart, Benefits, Details */}
        <div className="lg:col-span-6 flex flex-col">
          <span className="inline-flex w-fit items-center bg-organicBg text-organicText text-xs font-bold px-3 py-1 rounded-full">
            Organic
          </span>

          <h1 className="font-heading font-extrabold text-2xl sm:text-4xl text-ink tracking-tight mt-3">
            {product.name}
          </h1>

          {/* Pack-size selector (3 options) */}
          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-muted mb-2.5">
              Select pack size
            </p>
            <div className="grid grid-cols-3 gap-3" role="radiogroup" aria-label="Pack size">
              {product.packSizes.map((pack, idx) => {
                const selected = idx === selectedPackIdx;
                return (
                  <button
                    key={pack.unit}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setSelectedPackIdx(idx)}
                    className={`min-h-[60px] rounded-[14px] p-3 border-2 text-left transition-colors ${
                      selected
                        ? 'border-primary bg-organicBg/60'
                        : 'border-borderWarm bg-white hover:border-primary/50'
                    }`}
                  >
                    <span className="block text-sm font-bold text-ink">{pack.unit}</span>
                    <span className="block text-xs font-semibold text-primary mt-0.5">
                      ₹{pack.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price */}
          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-heading font-extrabold text-3xl text-ink">
              ₹{activePack.price}
            </span>
            <span className="text-xs text-muted font-medium">Inclusive of all taxes</span>
          </div>

          {/* Add to cart / Stepper */}
          <div className="mt-5">
            {qty === 0 ? (
              <button
                type="button"
                onClick={() => addItem(product, activePack, activePack.price)}
                className="w-full sm:w-auto min-w-[220px] min-h-[52px] px-8 rounded-[14px] bg-action hover:bg-primary text-white font-bold text-base transition-colors"
              >
                Add to cart
              </button>
            ) : (
              <div className="inline-flex items-center bg-action text-white rounded-[14px] min-h-[52px] overflow-hidden">
                <button
                  type="button"
                  onClick={() => updateQty(cartKey, -1)}
                  className="w-14 h-[52px] flex items-center justify-center hover:bg-primary transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" strokeWidth={2.5} />
                </button>
                <span className="w-12 text-center font-extrabold text-base" aria-live="polite">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => updateQty(cartKey, 1)}
                  className="w-14 h-[52px] flex items-center justify-center hover:bg-primary transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" strokeWidth={2.5} />
                </button>
              </div>
            )}
          </div>

          {/* 3 Benefit Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-7">
            {BENEFIT_TILES.map(({ icon: Icon, title, sub }) => (
              <div
                key={title}
                className="bg-pageBg border border-borderWarm rounded-[14px] p-3.5 flex items-start gap-3"
              >
                <Icon className="w-5 h-5 text-primary shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-ink">{title}</p>
                  <p className="text-[11px] text-muted mt-0.5 leading-snug">{sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Product Details List */}
          <div className="mt-7 pt-6 border-t border-borderWarm">
            <h2 className="font-heading font-bold text-base text-ink mb-3">Product details</h2>
            <dl className="divide-y divide-borderWarm text-sm">
              <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-0.5 sm:gap-2">
                <dt className="text-muted font-medium">Ingredients</dt>
                <dd className="sm:col-span-2 text-ink font-medium">{product.details.ingredients}</dd>
              </div>
              <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-0.5 sm:gap-2">
                <dt className="text-muted font-medium">Shelf life</dt>
                <dd className="sm:col-span-2 text-ink font-medium">{product.details.shelfLife}</dd>
              </div>
              <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-0.5 sm:gap-2">
                <dt className="text-muted font-medium">Storage</dt>
                <dd className="sm:col-span-2 text-ink font-medium">{product.details.storage}</dd>
              </div>
              <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-0.5 sm:gap-2">
                <dt className="text-muted font-medium">Certification</dt>
                <dd className="sm:col-span-2 text-ink font-medium">{product.details.certification}</dd>
              </div>
              <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-0.5 sm:gap-2">
                <dt className="text-muted font-medium">Origin</dt>
                <dd className="sm:col-span-2 text-ink font-medium">{product.details.origin}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* You may also like */}
      {related.length > 0 && (
        <RevealSection className="mt-14" aria-labelledby="related-heading">
          <h2
            id="related-heading"
            className="font-heading font-extrabold text-xl sm:text-2xl text-ink tracking-tight mb-5"
          >
            You may also like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </RevealSection>
      )}
    </div>
  );
}
