import { motion } from 'framer-motion';

const SectionTitle = ({ 
  title, 
  subtitle, 
  centered = true, 
  light = false,
  className = '' 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-12 ${centered ? 'text-center' : ''} ${className}`}
    >
      {/* Decorative Element */}
      <div className={`flex items-center ${centered ? 'justify-center' : ''} mb-4`}>
        <div className={`w-12 h-1 rounded-full ${light ? 'bg-cream-300' : 'bg-forest-500'}`}></div>
        <div className={`w-3 h-3 rounded-full mx-2 ${light ? 'bg-cream-200' : 'bg-primary-500'}`}></div>
        <div className={`w-12 h-1 rounded-full ${light ? 'bg-cream-300' : 'bg-forest-500'}`}></div>
      </div>
      
      <h2 className={`section-title ${light ? 'text-white' : 'text-primary-800'}`}>
        {title}
      </h2>
      
      {subtitle && (
        <p className={`section-subtitle ${light ? 'text-cream-200' : 'text-primary-600'} ${centered ? '' : 'max-w-none'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionTitle;
