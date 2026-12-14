import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Banknote,
  Building2,
  Check,
  Clock,
  CreditCard,
  Lock,
  MapPin,
  Plus,
  Smartphone,
} from 'lucide-react';
import Logo from '../components/Logo';
import { useCart } from '../context/CartContext';
import { SAMPLE_ADDRESSES } from '../data/products';

const DELIVERY_SLOTS = [
  { id: 'today-asap', label: 'Today ASAP', sub: 'Delivery in [X] hours' },
  { id: 'today-evening', label: 'Today 6–8 PM', sub: 'Evening fresh slot' },
  { id: 'tomorrow-morning', label: 'Tomorrow 8–10 AM', sub: 'Morning harvest slot' },
  { id: 'tomorrow-evening', label: 'Tomorrow 6–8 PM', sub: 'Evening slot' },
];

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI', sub: 'GPay, PhonePe, Paytm or UPI ID', icon: Smartphone },
  { id: 'card', label: 'Credit/debit card', sub: 'Visa, Mastercard, RuPay', icon: CreditCard },
  { id: 'netbanking', label: 'Net banking', sub: 'All major Indian banks', icon: Building2 },
  { id: 'cod', label: 'Cash on delivery', sub: 'Pay in cash or UPI at your door', icon: Banknote },
];

export default function CheckoutPage() {
  const {
    items,
    subtotal,
    deliveryFee,
    grandTotal,
    clearCart,
    selectedAddress,
    setSelectedAddress,
    setLastOrderSummary,
  } = useCart();

  const navigate = useNavigate();

  const [addresses, setAddresses] = useState(SAMPLE_ADDRESSES);
  const [addressId, setAddressId] = useState(selectedAddress?.id || SAMPLE_ADDRESSES[0].id);
  const [addingAddress, setAddingAddress] = useState(false);
  const [newAddrLabel, setNewAddrLabel] = useState('Other');
  const [newAddrLine, setNewAddrLine] = useState('');

  const [slotId, setSlotId] = useState(DELIVERY_SLOTS[0].id);
  const [paymentId, setPaymentId] = useState(PAYMENT_METHODS[0].id);

  const activeAddress = addresses.find((a) => a.id === addressId) || addresses[0];
  const activeSlot = DELIVERY_SLOTS.find((s) => s.id === slotId) || DELIVERY_SLOTS[0];
  const activePayment = PAYMENT_METHODS.find((p) => p.id === paymentId) || PAYMENT_METHODS[0];

  const handleSaveAddress = (e) => {
    e.preventDefault();
    if (!newAddrLine.trim()) return;
    const created = {
      id: `addr-${Date.now()}`,
      label: newAddrLabel.trim() || 'Other',
      name: 'Aarav Sharma',
      line: newAddrLine.trim(),
      phone: '+91 98765 43210',
    };
    setAddresses((prev) => [...prev, created]);
    setAddressId(created.id);
    setSelectedAddress(created);
    setNewAddrLine('');
    setAddingAddress(false);
  };

  const handlePlaceOrder = () => {
    setLastOrderSummary({
      address: activeAddress,
      slot: activeSlot,
      payment: activePayment.label,
      total: grandTotal,
      itemCount: items.reduce((s, i) => s + i.qty, 0),
    });
    setSelectedAddress(activeAddress);
    clearCart();
    navigate('/order/success');
  };

  return (
    <div className="min-h-screen bg-pageBg text-ink">
      {/* Minimal Header */}
      <header className="sticky top-0 z-40 bg-white/[0.92] backdrop-blur-md border-b border-borderWarm">
        <div className="tz-container py-3.5 flex items-center justify-between gap-4">
          <Link to="/" className="min-h-[44px] inline-flex items-center" aria-label="Taazamati home">
            <Logo size="sm" />
          </Link>
          <div className="inline-flex items-center gap-2 text-sm font-bold text-primary">
            <Lock className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
            <span>Secure checkout</span>
          </div>
        </div>
      </header>

      <main className="tz-container py-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: 3 Numbered Sections */}
          <div className="lg:col-span-8 space-y-6">
            {/* Section 1: Delivery Address */}
            <section className="bg-cardBg border border-borderWarm rounded-[18px] p-5 sm:p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-full bg-primary text-turmeric font-heading font-extrabold text-sm flex items-center justify-center shrink-0">
                  1
                </span>
                <h1 className="font-heading font-extrabold text-lg sm:text-xl text-ink">
                  Delivery address
                </h1>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {addresses.map((addr) => {
                  const selected = addr.id === addressId;
                  return (
                    <button
                      key={addr.id}
                      type="button"
                      onClick={() => setAddressId(addr.id)}
                      className={`text-left p-4 rounded-[14px] border-2 transition-colors min-h-[44px] ${
                        selected
                          ? 'border-primary bg-organicBg/60'
                          : 'border-borderWarm bg-white hover:border-primary/50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-ink">
                          <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
                          {addr.label}
                        </span>
                        {selected && (
                          <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center">
                            <Check className="w-3.5 h-3.5" strokeWidth={3} />
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted mt-1.5 leading-relaxed">{addr.line}</p>
                      <p className="text-xs font-medium text-ink mt-1">{addr.phone}</p>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setAddingAddress((v) => !v)}
                  className="p-4 rounded-[14px] border-2 border-dashed border-borderWarm hover:border-primary text-primary font-bold text-sm flex items-center justify-center gap-2 min-h-[104px] transition-colors"
                >
                  <Plus className="w-4 h-4" strokeWidth={2.5} />
                  <span>Add new address</span>
                </button>
              </div>

              {addingAddress && (
                <form
                  onSubmit={handleSaveAddress}
                  className="mt-4 p-4 rounded-[14px] bg-pageBg border border-borderWarm space-y-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={newAddrLabel}
                      onChange={(e) => setNewAddrLabel(e.target.value)}
                      placeholder="Label (e.g. Home)"
                      className="min-h-[44px] px-3 rounded-[10px] bg-white border border-borderWarm text-sm"
                    />
                    <input
                      type="text"
                      value={newAddrLine}
                      onChange={(e) => setNewAddrLine(e.target.value)}
                      placeholder="Full street address"
                      required
                      className="sm:col-span-2 min-h-[44px] px-3 rounded-[10px] bg-white border border-borderWarm text-sm"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="min-h-[44px] px-5 rounded-[10px] bg-primary text-white font-bold text-xs"
                    >
                      Save address
                    </button>
                    <button
                      type="button"
                      onClick={() => setAddingAddress(false)}
                      className="min-h-[44px] px-4 rounded-[10px] text-xs font-semibold text-muted hover:text-ink"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </section>

            {/* Section 2: Delivery Slot */}
            <section className="bg-cardBg border border-borderWarm rounded-[18px] p-5 sm:p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-full bg-primary text-turmeric font-heading font-extrabold text-sm flex items-center justify-center shrink-0">
                  2
                </span>
                <h2 className="font-heading font-extrabold text-lg sm:text-xl text-ink">
                  Delivery slot
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DELIVERY_SLOTS.map((slot) => {
                  const selected = slot.id === slotId;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => setSlotId(slot.id)}
                      className={`text-left p-4 rounded-[14px] border-2 transition-colors min-h-[44px] flex items-start justify-between gap-2 ${
                        selected
                          ? 'border-primary bg-organicBg/60'
                          : 'border-borderWarm bg-white hover:border-primary/50'
                      }`}
                    >
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-ink">
                          <Clock className="w-4 h-4 text-primary" aria-hidden="true" />
                          {slot.label}
                        </span>
                        <span className="block text-xs text-muted mt-1">{slot.sub}</span>
                      </div>
                      {selected && (
                        <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" strokeWidth={3} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Section 3: Payment */}
            <section className="bg-cardBg border border-borderWarm rounded-[18px] p-5 sm:p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-full bg-primary text-turmeric font-heading font-extrabold text-sm flex items-center justify-center shrink-0">
                  3
                </span>
                <h2 className="font-heading font-extrabold text-lg sm:text-xl text-ink">
                  Payment
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PAYMENT_METHODS.map(({ id, label, sub, icon: Icon }) => {
                  const selected = id === paymentId;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPaymentId(id)}
                      className={`text-left p-4 rounded-[14px] border-2 transition-colors min-h-[44px] flex items-start justify-between gap-2 ${
                        selected
                          ? 'border-primary bg-organicBg/60'
                          : 'border-borderWarm bg-white hover:border-primary/50'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <Icon className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <span className="block text-sm font-bold text-ink">{label}</span>
                          <span className="block text-xs text-muted mt-0.5">{sub}</span>
                        </div>
                      </div>
                      {selected && (
                        <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" strokeWidth={3} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-4 bg-cardBg border border-borderWarm rounded-[18px] p-5 sm:p-6 lg:sticky lg:top-24">
            <h2 className="font-heading font-bold text-lg text-ink mb-4">Order summary</h2>

            {items.length > 0 ? (
              <ul className="divide-y divide-borderWarm text-sm mb-4 max-h-60 overflow-y-auto">
                {items.map((item) => (
                  <li key={item.key} className="py-2.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold text-ink truncate">{item.name}</p>
                      <p className="text-xs text-muted">
                        {item.unit} × {item.qty}
                      </p>
                    </div>
                    <span className="font-bold text-ink shrink-0">₹{item.price * item.qty}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-muted mb-4">
                No items in cart. You can still preview placing an order or{' '}
                <Link to="/" className="text-primary font-bold underline">
                  add products
                </Link>
                .
              </p>
            )}

            <dl className="space-y-2 text-sm border-t border-borderWarm pt-3">
              <div className="flex justify-between">
                <dt className="text-muted">Items total</dt>
                <dd className="font-semibold text-ink">₹{subtotal}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Delivery</dt>
                <dd className="font-semibold">
                  {deliveryFee === 0 ? (
                    <span className="text-action font-bold">FREE</span>
                  ) : (
                    `₹${deliveryFee}`
                  )}
                </dd>
              </div>
              <div className="flex justify-between pt-2.5 mt-2 border-t border-borderWarm text-base">
                <dt className="font-heading font-extrabold text-ink">Total</dt>
                <dd className="font-heading font-extrabold text-xl text-primary">₹{grandTotal}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={handlePlaceOrder}
              className="mt-5 w-full min-h-[52px] px-6 rounded-[14px] bg-action hover:bg-primary text-white font-bold text-base transition-colors"
            >
              {paymentId === 'cod' ? 'Place order' : `Pay ₹${grandTotal} & place order`}
            </button>
          </aside>
        </div>
      </main>
    </div>
  );
}
