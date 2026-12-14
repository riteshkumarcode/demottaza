import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Minus, Plus, ShoppingBag, Tag, Trash2, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import SmartImage from '../components/SmartImage';

export default function CartPage() {
  const {
    items,
    totalItems,
    subtotal,
    deliveryFee,
    amountForFreeDelivery,
    grandTotal,
    updateQty,
    removeItem,
    selectedAddress,
  } = useCart();

  const [coupon, setCoupon] = useState('');
  const [couponNotice, setCouponNotice] = useState('');

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!coupon.trim()) {
      setCouponNotice('Enter a coupon code to preview.');
    } else {
      setCouponNotice(`Coupon "${coupon.trim().toUpperCase()}" checked (UI preview only).`);
    }
  };

  if (items.length === 0) {
    return (
      <div className="tz-container py-14">
        <div className="max-w-lg mx-auto bg-cardBg border border-borderWarm rounded-[24px] p-8 sm:p-10 text-center">
          <div className="w-16 h-16 rounded-full bg-organicBg text-primary flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-8 h-8" strokeWidth={1.9} aria-hidden="true" />
          </div>
          <h1 className="font-heading font-extrabold text-2xl text-ink">Your cart is empty</h1>
          <p className="text-sm text-muted mt-2">
            Add 100% organic spices, fresh fruits, dry fruits or cold-pressed oils to get started.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="min-h-[48px] px-6 inline-flex items-center gap-2 rounded-[12px] bg-action hover:bg-primary text-white font-bold text-sm transition-colors"
            >
              <span>Continue shopping</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="tz-container py-6 pb-16">
      <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink tracking-tight mb-6">
        My cart ({totalItems} {totalItems === 1 ? 'item' : 'items'})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Line items + Coupon */}
        <div className="lg:col-span-7 space-y-4">
          {/* Free delivery nudge */}
          <div className="bg-organicBg border border-primary/15 rounded-[16px] p-4 flex items-center gap-3">
            <Truck className="w-5 h-5 text-primary shrink-0" strokeWidth={2.2} aria-hidden="true" />
            <p className="text-sm font-semibold text-organicText">
              {amountForFreeDelivery > 0
                ? `Add ₹${amountForFreeDelivery} more for free delivery`
                : 'You have unlocked FREE delivery on this order!'}
            </p>
          </div>

          {/* Line items */}
          <div className="bg-cardBg border border-borderWarm rounded-[18px] divide-y divide-borderWarm">
            {items.map((item) => (
              <div key={item.key} className="p-3.5 sm:p-4 flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4">
                <Link
                  to={`/product/${item.productId}`}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-[12px] overflow-hidden shrink-0 border border-borderWarm"
                  style={{ backgroundColor: item.tint }}
                >
                  <SmartImage
                    src={item.image}
                    alt={item.name}
                    width={160}
                    height={160}
                    tint={item.tint}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-[140px]">
                  <Link
                    to={`/product/${item.productId}`}
                    className="font-semibold text-sm sm:text-base text-ink hover:text-primary line-clamp-2"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-muted mt-0.5">{item.unit}</p>
                  <p className="text-sm font-extrabold text-ink mt-1">
                    ₹{item.price * item.qty}
                    {item.qty > 1 && (
                      <span className="text-xs font-medium text-muted ml-1.5">
                        (₹{item.price} each)
                      </span>
                    )}
                  </p>
                </div>

                <div className="w-full sm:w-auto flex items-center justify-end gap-2 shrink-0 pt-1 sm:pt-0">
                  <div className="inline-flex items-center bg-action text-white rounded-[10px] min-h-[44px] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => updateQty(item.key, -1)}
                      className="w-9 h-11 flex items-center justify-center hover:bg-primary transition-colors"
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      <Minus className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </button>
                    <span className="w-7 text-center text-sm font-bold">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.key, 1)}
                      className="w-9 h-11 flex items-center justify-center hover:bg-primary transition-colors"
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.key)}
                    className="w-11 h-11 rounded-[10px] flex items-center justify-center text-muted hover:text-red-700 hover:bg-red-50 transition-colors"
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Coupon input (UI only) */}
          <div className="bg-cardBg border border-borderWarm rounded-[18px] p-4 sm:p-5">
            <p className="font-heading font-bold text-sm text-ink flex items-center gap-2 mb-3">
              <Tag className="w-4 h-4 text-primary" aria-hidden="true" />
              <span>Apply coupon</span>
            </p>
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <label htmlFor="tz-coupon-input" className="sr-only">
                Coupon code
              </label>
              <input
                id="tz-coupon-input"
                type="text"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="Enter coupon code"
                className="flex-1 min-h-[44px] px-3.5 rounded-[12px] bg-pageBg border border-borderWarm text-sm text-ink placeholder:text-muted focus:bg-white focus:border-primary focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[44px] px-5 rounded-[12px] border-2 border-primary text-primary font-bold text-sm hover:bg-primary hover:text-white transition-colors"
              >
                Apply
              </button>
            </form>
            {couponNotice && <p className="text-xs text-muted mt-2">{couponNotice}</p>}
          </div>
        </div>

        {/* Right: Bill details & Address card */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
          <div className="bg-cardBg border border-borderWarm rounded-[18px] p-5">
            <h2 className="font-heading font-bold text-lg text-ink mb-4">Bill details</h2>
            <dl className="space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-muted">Items total</dt>
                <dd className="font-semibold text-ink">₹{subtotal}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-muted">Delivery charge</dt>
                <dd className="font-semibold">
                  {deliveryFee === 0 ? (
                    <span className="text-action font-bold">FREE</span>
                  ) : (
                    <span className="text-ink">₹{deliveryFee}</span>
                  )}
                </dd>
              </div>
              <div className="pt-3 mt-3 border-t border-borderWarm flex items-center justify-between text-base">
                <dt className="font-heading font-extrabold text-ink">To pay</dt>
                <dd className="font-heading font-extrabold text-xl text-primary">₹{grandTotal}</dd>
              </div>
            </dl>
          </div>

          {/* Address card */}
          <div className="bg-cardBg border border-borderWarm rounded-[18px] p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-organicBg text-primary flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold uppercase tracking-wider text-muted">
                  Delivering to · {selectedAddress?.label || 'Home'}
                </p>
                <p className="text-sm font-semibold text-ink mt-0.5">
                  {selectedAddress?.line || '[address]'}
                </p>
                <p className="text-xs text-muted mt-1">Delivery in [X] hours</p>
              </div>
            </div>

            <Link
              to="/checkout"
              className="mt-5 w-full min-h-[52px] px-6 rounded-[14px] bg-action hover:bg-primary text-white font-bold text-base inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Proceed to checkout</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2.4} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
