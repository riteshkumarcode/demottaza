import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  HelpCircle,
  LogOut,
  MapPin,
  Package,
  RotateCcw,
  User,
} from 'lucide-react';
import {
  ACCOUNT_FAQS,
  SAMPLE_ADDRESSES,
  SAMPLE_ORDERS,
  getProductById,
} from '../data/products';
import { useCart } from '../context/CartContext';

const TABS = [
  { id: 'orders', label: 'My orders', icon: Package },
  { id: 'addresses', label: 'Saved addresses', icon: MapPin },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'help', label: 'Help & FAQs', icon: HelpCircle },
];

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState('orders');
  const [openFaq, setOpenFaq] = useState(0);
  const [profile, setProfile] = useState({
    name: 'Aarav Sharma',
    phone: '+91 98765 43210',
    email: 'aarav@example.com',
  });
  const [profileSaved, setProfileSaved] = useState(false);

  const { addItem } = useCart();
  const navigate = useNavigate();

  const handleReorder = (order) => {
    order.items.forEach((line) => {
      const product = getProductById(line.productId);
      if (product) {
        addItem(product, { unit: line.unit, price: line.price }, line.price);
      }
    });
    navigate('/cart');
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  return (
    <div className="tz-container py-6 pb-16">
      <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink tracking-tight mb-6">
        My account
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar Tabs (horizontal pills on mobile, vertical sidebar on lg) */}
        <aside className="lg:col-span-3 bg-cardBg border border-borderWarm rounded-[18px] p-2.5 sm:p-3">
          <nav
            aria-label="Account sections"
            className="flex lg:flex-col gap-1.5 lg:gap-1 overflow-x-auto lg:overflow-visible tz-no-scrollbar"
          >
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`shrink-0 lg:w-full min-h-[44px] lg:min-h-[48px] px-3.5 rounded-[12px] flex items-center gap-2 lg:gap-3 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-organicBg text-primary'
                      : 'text-ink hover:bg-pageBg font-semibold'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}

            <div className="shrink-0 lg:pt-2 lg:mt-2 lg:border-t border-borderWarm">
              <Link
                to="/"
                className="lg:w-full min-h-[44px] lg:min-h-[48px] px-3.5 rounded-[12px] flex items-center gap-2 lg:gap-3 text-xs sm:text-sm font-bold text-brownAccent hover:bg-pageBg whitespace-nowrap transition-colors"
              >
                <LogOut className="w-4 h-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                <span>Log out</span>
              </Link>
            </div>
          </nav>
        </aside>

        {/* Main Content Area */}
        <section className="lg:col-span-9 bg-cardBg border border-borderWarm rounded-[18px] p-5 sm:p-7">
          {activeTab === 'orders' && (
            <div>
              <h2 className="font-heading font-extrabold text-xl text-ink mb-4">My orders</h2>
              <div className="space-y-4">
                {SAMPLE_ORDERS.map((order) => (
                  <article
                    key={order.id}
                    className="border border-borderWarm rounded-[16px] p-4 sm:p-5 bg-pageBg/50"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-borderWarm">
                      <div>
                        <p className="font-heading font-bold text-base text-ink">
                          Order #{order.id}
                        </p>
                        <p className="text-xs text-muted">{order.date}</p>
                      </div>
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full ${order.statusTone}`}
                      >
                        {order.status}
                      </span>
                    </div>

                    <ul className="py-3 space-y-1 text-sm text-ink">
                      {order.items.map((item) => (
                        <li key={`${order.id}-${item.productId}`} className="flex justify-between gap-2">
                          <span className="text-muted">
                            {item.name} ({item.unit}) × {item.qty}
                          </span>
                          <span className="font-semibold">₹{item.price * item.qty}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-3 border-t border-borderWarm flex flex-wrap items-center justify-between gap-3">
                      <p className="text-sm font-extrabold text-ink">Total: ₹{order.total}</p>
                      <div className="flex items-center gap-2">
                        <Link
                          to="/order/success"
                          className="min-h-[44px] px-4 rounded-[10px] border border-borderWarm bg-white hover:border-primary text-ink font-bold text-xs inline-flex items-center"
                        >
                          Track
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleReorder(order)}
                          className="min-h-[44px] px-4 rounded-[10px] bg-action hover:bg-primary text-white font-bold text-xs inline-flex items-center gap-1.5 transition-colors"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Reorder</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'addresses' && (
            <div>
              <h2 className="font-heading font-extrabold text-xl text-ink mb-4">
                Saved addresses
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SAMPLE_ADDRESSES.map((addr) => (
                  <div
                    key={addr.id}
                    className="border border-borderWarm rounded-[16px] p-4 bg-pageBg/50"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary bg-organicBg px-2.5 py-1 rounded-full">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      {addr.label}
                    </span>
                    <p className="font-bold text-sm text-ink mt-2.5">{addr.name}</p>
                    <p className="text-sm text-muted mt-1 leading-relaxed">{addr.line}</p>
                    <p className="text-xs font-semibold text-ink mt-2">{addr.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div>
              <h2 className="font-heading font-extrabold text-xl text-ink mb-4">Profile</h2>
              <form onSubmit={handleProfileSave} className="max-w-md space-y-4">
                <div>
                  <label htmlFor="tz-profile-name" className="block text-xs font-bold text-ink mb-1.5">
                    Full name
                  </label>
                  <input
                    id="tz-profile-name"
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="w-full min-h-[46px] px-3.5 rounded-[12px] bg-pageBg border border-borderWarm text-sm text-ink focus:bg-white focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="tz-profile-phone" className="block text-xs font-bold text-ink mb-1.5">
                    Mobile number
                  </label>
                  <input
                    id="tz-profile-phone"
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="w-full min-h-[46px] px-3.5 rounded-[12px] bg-pageBg border border-borderWarm text-sm text-ink focus:bg-white focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="tz-profile-email" className="block text-xs font-bold text-ink mb-1.5">
                    Email address
                  </label>
                  <input
                    id="tz-profile-email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="w-full min-h-[46px] px-3.5 rounded-[12px] bg-pageBg border border-borderWarm text-sm text-ink focus:bg-white focus:border-primary focus:outline-none"
                  />
                </div>
                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="min-h-[46px] px-6 rounded-[12px] bg-action hover:bg-primary text-white font-bold text-sm transition-colors"
                  >
                    Save changes
                  </button>
                  {profileSaved && (
                    <span className="text-xs font-bold text-action">Profile updated</span>
                  )}
                </div>
              </form>
            </div>
          )}

          {activeTab === 'help' && (
            <div>
              <h2 className="font-heading font-extrabold text-xl text-ink mb-4">Help &amp; FAQs</h2>
              <div className="divide-y divide-borderWarm border border-borderWarm rounded-[16px] overflow-hidden">
                {ACCOUNT_FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q} className="bg-white">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full min-h-[54px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left font-bold text-sm text-ink hover:bg-pageBg/60 transition-colors"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-primary shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 sm:px-5 pb-4 text-sm text-muted leading-relaxed">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
