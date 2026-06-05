import React, { useEffect, useState } from 'react';

export default function AnimatedCounter({ value, prefix = '', suffix = '', duration = 800 }) {
  const cleanValString = value.toString().replace(/[^0-9.]/g, '');
  const targetNum = parseFloat(cleanValString);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isNaN(targetNum)) {
      setCount(value);
      return;
    }

    let active = true;
    const startTime = performance.now();

    const run = (now) => {
      if (!active) return;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out quad formula
      const ease = progress * (2 - progress);
      const current = ease * targetNum;

      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(run);
      } else {
        setCount(targetNum);
      }
    };

    requestAnimationFrame(run);

    return () => {
      active = false;
    };
  }, [value, targetNum, duration]);

  if (isNaN(targetNum)) {
    return <span>{value}</span>;
  }

  // Format value back matching user style
  const isFloat = value.toString().includes('.');
  const hasK = value.toString().toLowerCase().includes('k');
  const hasPercent = value.toString().includes('%');

  let formattedVal = count;
  if (isFloat) {
    formattedVal = count.toFixed(1);
  } else {
    formattedVal = Math.floor(count);
  }

  if (hasK) {
    formattedVal = `${formattedVal}K`;
  }
  if (hasPercent) {
    formattedVal = `${formattedVal}%`;
  }

  return (
    <span>
      {prefix}{formattedVal}{suffix}
    </span>
  );
}
