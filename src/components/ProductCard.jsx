import { Link } from 'react-router-dom';
import { Minus, Plus } from 'lucide-react';
import SmartImage from './SmartImage';
import { makeCartKey, useCart } from '../context/CartContext';

export default function ProductCard({ product, dealMode = false, className = '' }) {
  const { addItem, updateQty, getItemQty } = useCart();
  const displayPrice = dealMode && product.dealPrice ? product.dealPrice : product.price;
  const displayMrp = dealMode && product.mrp ? product.mrp : null;
  const qty = getItemQty(product.id, product.unit);
  const cartKey = makeCartKey(product.id, product.unit);

  return (
    <article
      className={`bg-cardBg border border-borderWarm rounded-[16px] p-3 flex flex-col justify-between hover:shadow-md transition-shadow ${className}`.trim()}
    >
      <div>
        <div className="relative mb-2.5">
          <Link
            to={`/product/${product.id}`}
            className="block aspect-square rounded-[12px] overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            style={{ backgroundColor: product.tint }}
          >
            <SmartImage
              src={product.image}
              alt={`${product.name} ${product.unit} organic pack`}
              width={800}
              height={800}
              tint={product.tint}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </Link>
          <span className="absolute top-2 left-2 bg-organicBg text-organicText text-[11px] font-bold px-2 py-0.5 rounded-full">
            Organic
          </span>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="block font-semibold text-sm text-ink leading-snug line-clamp-2 min-h-[2.5rem] hover:text-primary transition-colors"
        >
          {product.name}
        </Link>
        <p className="text-xs text-muted mt-1">{product.unit}</p>
      </div>

      <div className="mt-3 pt-2 flex items-center justify-between gap-1.5 sm:gap-2">
        <div className="flex flex-col leading-tight min-w-0">
          <span className="text-sm sm:text-base font-extrabold text-ink">₹{displayPrice}</span>
          {displayMrp && (
            <span className="text-[11px] sm:text-xs text-muted line-through">₹{displayMrp}</span>
          )}
        </div>

        {qty === 0 ? (
          <button
            type="button"
            onClick={() => addItem(product, { unit: product.unit, price: displayPrice }, displayPrice)}
            className="min-h-[44px] min-w-[64px] sm:min-w-[72px] px-3 sm:px-4 rounded-[10px] border-2 border-action text-action font-bold text-xs sm:text-sm hover:bg-action hover:text-white transition-colors shrink-0"
            aria-label={`Add ${product.name} to cart`}
          >
            ADD
          </button>
        ) : (
          <div className="inline-flex items-center bg-action text-white rounded-[10px] min-h-[44px] overflow-hidden shrink-0">
            <button
              type="button"
              onClick={() => updateQty(cartKey, -1)}
              className="w-8 sm:w-9 h-11 flex items-center justify-center hover:bg-primary transition-colors"
              aria-label={`Decrease quantity of ${product.name}`}
            >
              <Minus className="w-3.5 h-3.5" strokeWidth={2.5} />
            </button>
            <span className="w-5 sm:w-6 text-center text-xs sm:text-sm font-bold" aria-live="polite">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => updateQty(cartKey, 1)}
              className="w-8 sm:w-9 h-11 flex items-center justify-center hover:bg-primary transition-colors"
              aria-label={`Increase quantity of ${product.name}`}
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
