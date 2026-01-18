import { useEffect, useState, useRef } from 'react';

/**
 * Hook untuk animasi counter angka
 * @param {number} end - Angka target
 * @param {number} duration - Durasi animasi dalam ms
 * @param {boolean} start - Trigger untuk memulai animasi
 */
const useCountUp = (end, duration = 2000, start = false) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!start) return;

    const startTime = Date.now();
    const endValue = Number(end);

    const animate = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);
      
      // Easing function untuk animasi lebih smooth
      const easeOutQuad = progress * (2 - progress);
      const currentCount = Math.floor(easeOutQuad * endValue);
      
      setCount(currentCount);
      countRef.current = currentCount;

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setCount(endValue);
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [end, duration, start]);

  return count;
};

export default useCountUp;
