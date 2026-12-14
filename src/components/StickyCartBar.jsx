import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const HIDDEN_PATHS = ['/cart', '/checkout', '/order/success', '/login'];

export default function StickyCartBar() {
  const { totalItems, subtotal } = useCart();
  const { pathname } = useLocation();

  if (totalItems === 0 || HIDDEN_PATHS.includes(pathname)) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-0 right-0 z-40 px-4 pointer-events-none">
      <div className="max-w-lg mx-auto pointer-events-auto">
        <Link
          to="/cart"
          className="flex items-center justify-between gap-3 bg-primary hover:bg-action text-white px-5 py-3 min-h-[52px] rounded-[14px] shadow-xl transition-colors"
        >
          <span className="flex items-center gap-2.5 text-sm font-bold">
            <ShoppingBag className="w-4 h-4 text-turmeric shrink-0" strokeWidth={2.2} aria-hidden="true" />
            <span>
              {totalItems} {totalItems === 1 ? 'item' : 'items'} · ₹{subtotal}
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-turmeric">
            <span>View cart</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.4} aria-hidden="true" />
          </span>
        </Link>
      </div>
    </div>
  );
}
