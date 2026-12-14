import { CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Toast() {
  const { toastMessage, totalItems } = useCart();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed left-1/2 z-50 tz-toast ${
        totalItems > 0 ? 'bottom-20' : 'bottom-6'
      }`}
    >
      <div className="flex items-center gap-2 bg-ink text-white text-sm font-semibold px-4 py-2.5 rounded-[12px] shadow-lg whitespace-nowrap">
        <CheckCircle2 className="w-4 h-4 text-turmeric shrink-0" strokeWidth={2.2} aria-hidden="true" />
        <span>{toastMessage}</span>
      </div>
    </div>
  );
}
