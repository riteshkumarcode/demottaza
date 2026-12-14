import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, MapPin, Search, ShoppingBag, User, X } from 'lucide-react';
import Logo from './Logo';
import SmartImage from './SmartImage';
import { useCart } from '../context/CartContext';
import { useRotatingPlaceholder } from '../hooks/useRotatingPlaceholder';
import { PRODUCTS, SAMPLE_ADDRESSES } from '../data/products';

const SEARCH_PLACEHOLDERS = ['haldi', 'almonds', 'cold-pressed oil', 'desi ghee'];

export default function Header() {
  const { totalItems, subtotal, cartPopTick, selectedAddress, setSelectedAddress } = useCart();
  const placeholderWord = useRotatingPlaceholder(SEARCH_PLACEHOLDERS, 2500);
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [popping, setPopping] = useState(false);
  const searchBoxRef = useRef(null);
  const locationBoxRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (cartPopTick === 0) return undefined;
    setPopping(true);
    const id = setTimeout(() => setPopping(false), 340);
    return () => clearTimeout(id);
  }, [cartPopTick]);

  useEffect(() => {
    function handleOutside(e) {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
      if (locationBoxRef.current && !locationBoxRef.current.contains(e.target)) {
        setLocationOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const searchResults = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.subcategory.toLowerCase().includes(trimmed)
    ).slice(0, 6);
  }, [query]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      navigate(`/product/${searchResults[0].id}`);
      setSearchFocused(false);
      setQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/[0.92] backdrop-blur-md border-b border-borderWarm">
      <div className="tz-container py-2.5 sm:py-3">
        <div className="flex flex-wrap lg:flex-nowrap items-center gap-2 sm:gap-3 lg:gap-5">
          {/* Logo */}
          <Link
            to="/"
            className="min-h-[44px] inline-flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
            aria-label="Taazamati home"
          >
            <Logo size="sm" />
          </Link>

          {/* Login & Cart (stays on Row 1 on mobile, moves to right end on desktop) */}
          <div className="flex items-center gap-1.5 sm:gap-3 ml-auto lg:order-last">
            <Link
              to="/login"
              className="min-h-[44px] px-2.5 sm:px-4 rounded-[12px] inline-flex items-center gap-1.5 sm:gap-2 text-sm font-semibold text-ink hover:bg-pageBg transition-colors"
            >
              <User className="w-4 h-4 text-primary shrink-0" strokeWidth={2.2} aria-hidden="true" />
              <span>Login</span>
            </Link>

            <Link
              to="/cart"
              className={`min-h-[44px] px-3 sm:px-4 rounded-[12px] inline-flex items-center gap-2 font-bold text-xs sm:text-sm transition-colors shrink-0 ${
                totalItems === 0
                  ? 'bg-turmeric text-ink hover:brightness-95'
                  : 'bg-action text-white hover:bg-primary'
              } ${popping ? 'tz-cart-pop' : ''}`}
              aria-label={
                totalItems === 0
                  ? 'My Cart, empty'
                  : `My Cart, ${totalItems} items, total ₹${subtotal}`
              }
            >
              <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
              {totalItems === 0 ? (
                <span>My Cart</span>
              ) : (
                <span className="flex flex-col leading-tight text-left">
                  <span className="text-[11px] font-semibold opacity-90">
                    {totalItems} {totalItems === 1 ? 'item' : 'items'}
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold">₹{subtotal}</span>
                </span>
              )}
            </Link>
          </div>

          {/* Delivery & Location selector */}
          <div ref={locationBoxRef} className="relative w-full lg:w-auto">
            <button
              type="button"
              onClick={() => setLocationOpen((o) => !o)}
              className="w-full lg:w-auto min-h-[44px] px-2.5 py-1 rounded-[12px] bg-pageBg/70 lg:bg-transparent hover:bg-pageBg transition-colors text-left flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-expanded={locationOpen}
              aria-haspopup="dialog"
            >
              <MapPin className="w-4 h-4 text-primary shrink-0" strokeWidth={2.2} aria-hidden="true" />
              <span className="leading-tight min-w-0 flex-1">
                <span className="block text-xs font-extrabold text-ink">
                  Delivery in [X] hours
                </span>
                <span className="flex items-center gap-1 text-xs text-muted">
                  <span className="truncate max-w-[240px] lg:max-w-[170px]">
                    {selectedAddress
                      ? `${selectedAddress.label} · Select your location`
                      : 'Select your location'}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </span>
              </span>
            </button>

            {locationOpen && (
              <div
                role="dialog"
                aria-label="Select delivery location"
                className="absolute left-0 right-0 sm:right-auto mt-2 sm:w-80 bg-white border border-borderWarm rounded-[16px] shadow-xl p-4 z-50"
              >
                <div className="flex items-center justify-between mb-3">
                  <p className="font-heading font-bold text-sm text-ink">Select your location</p>
                  <button
                    type="button"
                    onClick={() => setLocationOpen(false)}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-muted hover:bg-pageBg"
                    aria-label="Close location selector"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-2">
                  {SAMPLE_ADDRESSES.map((addr) => {
                    const active = selectedAddress?.id === addr.id;
                    return (
                      <button
                        key={addr.id}
                        type="button"
                        onClick={() => {
                          setSelectedAddress(addr);
                          setLocationOpen(false);
                        }}
                        className={`w-full text-left p-3 rounded-[12px] border transition-colors min-h-[44px] ${
                          active
                            ? 'border-primary bg-organicBg/60'
                            : 'border-borderWarm hover:bg-pageBg'
                        }`}
                      >
                        <span className="block text-xs font-bold text-primary">{addr.label}</span>
                        <span className="block text-xs text-muted mt-0.5">{addr.line}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Rotating Search Box */}
          <div ref={searchBoxRef} className="relative flex-1 min-w-0 w-full lg:w-auto">
            <form onSubmit={handleSearchSubmit} role="search">
              <label htmlFor="tz-header-search" className="sr-only">
                Search organic products
              </label>
              <div className="relative flex items-center">
                <Search
                  className="w-4 h-4 text-muted absolute left-3.5 pointer-events-none"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
                <input
                  id="tz-header-search"
                  type="search"
                  value={query}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Search "${placeholderWord}"`}
                  className="w-full min-h-[44px] pl-10 pr-4 rounded-[12px] bg-pageBg border border-borderWarm text-sm text-ink placeholder:text-muted focus:bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors"
                />
              </div>
            </form>

            {searchFocused && query.trim().length > 0 && (
              <div className="absolute left-0 right-0 mt-1.5 bg-white border border-borderWarm rounded-[16px] shadow-xl overflow-hidden z-50">
                {searchResults.length === 0 ? (
                  <p className="p-4 text-sm text-muted">No matching organic products found.</p>
                ) : (
                  <ul>
                    {searchResults.map((p) => (
                      <li key={p.id}>
                        <Link
                          to={`/product/${p.id}`}
                          onClick={() => {
                            setSearchFocused(false);
                            setQuery('');
                          }}
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-pageBg transition-colors min-h-[44px]"
                        >
                          <SmartImage
                            src={p.image}
                            alt={p.name}
                            width={40}
                            height={40}
                            tint={p.tint}
                            className="w-10 h-10 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-ink truncate">{p.name}</p>
                            <p className="text-xs text-muted">{p.unit}</p>
                          </div>
                          <span className="text-sm font-bold text-primary">₹{p.price}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
