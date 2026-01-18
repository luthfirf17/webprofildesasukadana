import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import AnimatedCounter from './AnimatedCounter';

const StatCard = ({ icon, value, label, className = '', animate = true }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  
  // Ekstrak angka dari value jika berupa string
  const numericValue = typeof value === 'string' 
    ? parseInt(value.replace(/\D/g, '')) 
    : value;
  
  const suffix = typeof value === 'string' 
    ? value.replace(/[\d,\.]/g, '') 
    : '';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5 }}
      className={`text-center p-6 group ${className}`}
    >
      {icon && (
        <motion.div 
          className="w-14 h-14 bg-forest-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-forest-200 group-hover:scale-110 transition-all duration-300"
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-forest-600 text-2xl">{icon}</span>
        </motion.div>
      )}
      <h4 className="font-heading font-bold text-3xl text-primary-800 mb-1">
        {animate && !isNaN(numericValue) ? (
          <AnimatedCounter value={numericValue} suffix={suffix} />
        ) : (
          value
        )}
      </h4>
      <p className="text-primary-600 text-sm">{label}</p>
    </motion.div>
  );
};

export default StatCard;
