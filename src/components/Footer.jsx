import { Link } from 'react-router-dom';
import Logo from './Logo';
import { CATEGORIES } from '../data/products';

export default function Footer() {
  return (
    <footer className="bg-footer text-white mt-14 sm:mt-16">
      <div className="tz-container pt-10 pb-24 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          <div>
            <Link to="/" className="inline-flex items-center min-h-[44px]" aria-label="Taazamati home">
              <Logo darkBg />
            </Link>
            <p className="mt-3 text-sm text-white/75 leading-relaxed">
              100% organic spices, fresh fruits, dry fruits, cold-pressed oils and everyday pantry
              staples. Delivered in [X] hours.
            </p>
            <p className="mt-3 text-xs text-white/60">Address: [address]</p>
          </div>

          <div>
            <h2 className="font-heading font-bold text-sm uppercase tracking-wider text-turmeric mb-3">
              Categories
            </h2>
            <ul className="space-y-1.5 text-sm text-white/80">
              {CATEGORIES.slice(0, 5).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="inline-flex items-center min-h-[36px] hover:text-turmeric transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading font-bold text-sm uppercase tracking-wider text-turmeric mb-3">
              More staples
            </h2>
            <ul className="space-y-1.5 text-sm text-white/80">
              {CATEGORIES.slice(5).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="inline-flex items-center min-h-[36px] hover:text-turmeric transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading font-bold text-sm uppercase tracking-wider text-turmeric mb-3">
              Account &amp; help
            </h2>
            <ul className="space-y-1.5 text-sm text-white/80">
              <li>
                <Link
                  to="/account"
                  className="inline-flex items-center min-h-[36px] hover:text-turmeric transition-colors"
                >
                  My account
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="inline-flex items-center min-h-[36px] hover:text-turmeric transition-colors"
                >
                  My cart
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="inline-flex items-center min-h-[36px] hover:text-turmeric transition-colors"
                >
                  Login / Sign up
                </Link>
              </li>
              <li className="pt-2 text-xs text-white/65">
                Certification: [Certification]
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/65">
          <p>© {new Date().getFullYear()} Taazamati. All rights reserved.</p>
          <p>Pay securely via UPI, cards, net banking or COD. Free delivery on orders ₹499+.</p>
        </div>
      </div>
    </footer>
  );
}
