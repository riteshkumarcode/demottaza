import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export default function RevealSection({ children, className = '', as: Tag = 'section', ...rest }) {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <Tag
      ref={ref}
      className={`tz-reveal ${isVisible ? 'tz-reveal-visible' : ''} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}
