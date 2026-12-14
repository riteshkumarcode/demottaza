import { useEffect, useState } from 'react';

function getRemainingToMidnight() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const diffSec = Math.max(0, Math.floor((midnight - now) / 1000));
  const hours = String(Math.floor(diffSec / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
  const seconds = String(diffSec % 60).padStart(2, '0');
  return { hours, minutes, seconds };
}

export function useCountdown() {
  const [timeLeft, setTimeLeft] = useState(getRemainingToMidnight);

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(getRemainingToMidnight());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return timeLeft;
}
