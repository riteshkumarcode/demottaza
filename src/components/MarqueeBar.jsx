const MARQUEE_TEXT =
  'Free delivery on orders above ₹499 ✦ 100% organic, every product ✦ Delivery in [X] hours ✦ Pay by UPI, cards or COD ✦ New: cold-pressed oils';

export default function MarqueeBar() {
  return (
    <div
      className="bg-primary text-turmeric overflow-hidden py-2 text-xs sm:text-[13px] font-semibold tracking-wide"
      role="region"
      aria-label="Store announcements"
    >
      <div className="tz-marquee-track">
        {[0, 1, 2, 3].map((idx) => (
          <span key={idx} className="whitespace-nowrap pr-10" aria-hidden={idx > 0}>
            {MARQUEE_TEXT} &nbsp;✦
          </span>
        ))}
      </div>
    </div>
  );
}
