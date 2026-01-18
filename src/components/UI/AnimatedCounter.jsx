import { useEffect, useState } from 'react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import useCountUp from '../../hooks/useCountUp';

const AnimatedCounter = ({ value, suffix = '', className = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const count = useCountUp(value, 2000, isInView);

  return (
    <span ref={ref} className={className}>
      {count.toLocaleString('id-ID')}{suffix}
    </span>
  );
};

export default AnimatedCounter;
