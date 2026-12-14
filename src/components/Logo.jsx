export default function Logo({ darkBg = false, size = 'md' }) {
  const iconSize = size === 'sm' ? 'w-8 h-8 rounded-[10px]' : 'w-10 h-10 rounded-[12px]';
  const textSize = size === 'sm' ? 'text-xl' : 'text-[22px]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`${iconSize} bg-primary flex items-center justify-center shrink-0 shadow-sm`}
        aria-hidden="true"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19.5 4.5C12.5 4.5 6.5 8.5 5.5 16.5C5.3 18 5.5 19.5 5.5 19.5C5.5 19.5 7 19.7 8.5 19.5C16.5 18.5 19.5 12.5 19.5 4.5Z"
            fill="#F4C430"
          />
          <path
            d="M5.5 19.5C8.5 16 12 12.5 16 9"
            stroke="#14532D"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className={`font-heading font-extrabold tracking-tight leading-none ${textSize}`}>
        <span className={darkBg ? 'text-white' : 'text-primary'}>taaza</span>
        <span className={darkBg ? 'text-turmeric' : 'text-brownAccent'}>mati</span>
      </span>
    </span>
  );
}
