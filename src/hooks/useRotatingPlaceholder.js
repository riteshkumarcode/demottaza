import { useEffect, useState } from 'react';

export function useRotatingPlaceholder(items, intervalMs = 2500) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!items || items.length <= 1) return undefined;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [items, intervalMs]);

  return items[index] ?? '';
}
