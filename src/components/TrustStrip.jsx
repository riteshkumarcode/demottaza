import { Clock, Leaf, ShieldCheck, Sprout } from 'lucide-react';
import RevealSection from './RevealSection';

const TRUST_ITEMS = [
  {
    icon: Leaf,
    title: '100% organic',
    desc: 'Every spice, fruit, dry fruit and staple is organically grown.',
  },
  {
    icon: Sprout,
    title: 'Farm to doorstep',
    desc: 'Sourced directly from partner organic farms across India.',
  },
  {
    icon: Clock,
    title: 'Delivery in [X] hours',
    desc: 'Packed fresh and delivered to your kitchen quickly.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure payments',
    desc: 'Pay easily by UPI, cards and COD.',
  },
];

export default function TrustStrip() {
  return (
    <RevealSection className="tz-container mt-14" aria-label="Why shop with Taazamati">
      <div className="bg-white border border-borderWarm rounded-[24px] p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {TRUST_ITEMS.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-[14px] bg-organicBg text-primary flex items-center justify-center shrink-0">
              <Icon className="w-6 h-6" strokeWidth={2} aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base text-ink">{title}</h3>
              <p className="text-sm text-muted mt-1 leading-snug">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </RevealSection>
  );
}
