import { useEffect, useState } from 'react';
import { Hourglass } from 'lucide-react';

const INITIAL_SECONDS = 3 * 24 * 60 * 60 + 14 * 60 * 60 + 42 * 60 + 18;

function formatParts(totalSeconds) {
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

export default function CountdownTimer({ variant = 'inline' }) {
  const [remaining, setRemaining] = useState(INITIAL_SECONDS);

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const { days, hours, minutes, seconds } = formatParts(remaining);

  if (variant === 'boxes') {
    return (
      <div className="countdown-boxes" aria-label="Next batch countdown">
        {[
          { label: 'DAYS', value: days },
          { label: 'HRS', value: hours },
          { label: 'MIN', value: minutes },
          { label: 'SEC', value: seconds },
        ].map((item) => (
          <div key={item.label} className="countdown-box">
            <span className="countdown-num">{item.value}</span>
            <span className="countdown-lbl">{item.label}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <p className="countdown-inline">
      <Hourglass className="inline-icon" aria-hidden="true" /> Next batch starts in{' '}
      <strong>
        {days}d {hours}h {minutes}m {seconds}s
      </strong>
    </p>
  );
}
