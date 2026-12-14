import { Link } from 'react-router-dom';
import { Check, CheckCircle2, CreditCard, MapPin, Package, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';

const TRACKER_STEPS = [
  { title: 'Order placed', sub: 'We have received your organic order.', state: 'done' },
  { title: 'Packed fresh', sub: 'Your items are being hand-packed right now.', state: 'current' },
  { title: 'Out for delivery', sub: 'Our delivery partner will head your way.', state: 'pending' },
  { title: 'Delivered', sub: 'Estimated delivery in [X] hours.', state: 'pending' },
];

export default function OrderSuccessPage() {
  const { lastOrderSummary, selectedAddress } = useCart();

  const addressLine =
    lastOrderSummary?.address?.line || selectedAddress?.line || '[address]';
  const addressLabel =
    lastOrderSummary?.address?.label || selectedAddress?.label || 'Home';
  const paymentLabel = lastOrderSummary?.payment || 'UPI / Cash on delivery';
  const totalAmount = lastOrderSummary?.total;

  return (
    <div className="tz-container py-8 pb-16">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Green Confirmation Card */}
        <div className="bg-primary text-white rounded-[24px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-turmeric text-ink flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-7 h-7" strokeWidth={2.4} aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-turmeric">
                Order confirmed
              </p>
              <h1 className="font-heading font-extrabold text-2xl sm:text-3xl mt-1">
                Order #TZM-[ORDER ID]
              </h1>
              <p className="text-sm text-white/85 mt-1">
                Thank you for shopping organic with Taazamati. Delivery in [X] hours.
              </p>
            </div>
          </div>
          {typeof totalAmount === 'number' && totalAmount > 0 && (
            <div className="bg-white/10 rounded-[14px] px-4 py-3 text-left sm:text-right shrink-0">
              <span className="block text-xs text-white/75">Order total</span>
              <span className="font-heading font-extrabold text-xl text-turmeric">
                ₹{totalAmount}
              </span>
            </div>
          )}
        </div>

        {/* Vertical Order Tracker */}
        <section className="bg-cardBg border border-borderWarm rounded-[18px] p-6">
          <h2 className="font-heading font-bold text-lg text-ink mb-5 flex items-center gap-2">
            <Package className="w-5 h-5 text-primary" aria-hidden="true" />
            <span>Live order status</span>
          </h2>

          <ol className="space-y-0">
            {TRACKER_STEPS.map((step, idx) => {
              const isLast = idx === TRACKER_STEPS.length - 1;
              return (
                <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                  {!isLast && (
                    <span
                      className={`absolute left-[15px] top-8 bottom-0 w-0.5 ${
                        step.state === 'done' ? 'bg-action' : 'bg-borderWarm'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <div
                    className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center shrink-0 border-2 ${
                      step.state === 'done'
                        ? 'bg-action border-action text-white'
                        : step.state === 'current'
                        ? 'bg-turmeric border-primary text-ink'
                        : 'bg-pageBg border-borderWarm text-muted'
                    }`}
                  >
                    {step.state === 'done' ? (
                      <Check className="w-4 h-4" strokeWidth={3} />
                    ) : step.state === 'current' ? (
                      <Truck className="w-4 h-4" strokeWidth={2.4} />
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-muted/40" />
                    )}
                  </div>
                  <div className="pt-0.5">
                    <div className="flex items-center gap-2">
                      <p className="font-heading font-bold text-base text-ink">{step.title}</p>
                      {step.state === 'current' && (
                        <span className="bg-turmeric/30 text-ink text-[11px] font-bold px-2 py-0.5 rounded-full">
                          In progress
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted mt-0.5">{step.sub}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Delivering-to & Payment Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-cardBg border border-borderWarm rounded-[18px] p-5 flex items-start gap-3">
            <div className="w-10 h-10 rounded-[12px] bg-organicBg text-primary flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted">
                Delivering to · {addressLabel}
              </p>
              <p className="text-sm font-semibold text-ink mt-1">{addressLine}</p>
              {lastOrderSummary?.slot && (
                <p className="text-xs text-muted mt-1">Slot: {lastOrderSummary.slot.label}</p>
              )}
            </div>
          </div>

          <div className="bg-cardBg border border-borderWarm rounded-[18px] p-5 flex items-start gap-3">
            <div className="w-10 h-10 rounded-[12px] bg-organicBg text-primary flex items-center justify-center shrink-0">
              <CreditCard className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted">Payment</p>
              <p className="text-sm font-semibold text-ink mt-1">{paymentLabel}</p>
              <p className="text-xs text-muted mt-1">Receipt sent to your account</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            to="/account"
            className="min-h-[48px] px-6 rounded-[12px] bg-primary hover:bg-action text-white font-bold text-sm inline-flex items-center justify-center transition-colors"
          >
            View my orders
          </Link>
          <Link
            to="/"
            className="min-h-[48px] px-6 rounded-[12px] bg-white border border-borderWarm hover:border-primary text-ink font-bold text-sm inline-flex items-center justify-center transition-colors"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
