import { useEffect, useState } from 'react';
import { usePageMeta } from '@/hooks/usePageMeta';
import './ExposedYPage.css';

function timeUntilAugust4(): string {
  const now = new Date();
  let target = new Date(now.getFullYear(), 7, 4);
  if (now > target) {
    target = new Date(now.getFullYear() + 1, 7, 4);
  }

  const diffMs = target.getTime() - now.getTime();
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);

  return `${days} Tage, ${hours} Stunden, ${minutes} Minuten und ${seconds} Sekunden`;
}

export default function ExposedYPage() {
  const [timeLeft, setTimeLeft] = useState(timeUntilAugust4);

  usePageMeta('YanuGroup - ExposedY');

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(timeUntilAugust4()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="page-exposedy">
      <div className="daddy">
        <h1>In Entwicklung</h1>
        <p>In {timeLeft} verfügbar</p>
      </div>
    </div>
  );
}
