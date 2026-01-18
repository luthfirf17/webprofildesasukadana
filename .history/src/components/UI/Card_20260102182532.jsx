import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Card = ({
  children,
  className = '',
  hoverable = true,
  link = null,
  onClick = null,
}) => {
  const baseClasses = `bg-white rounded-2xl overflow-hidden ${
    hoverable ? 'hover:shadow-elevated transition-all duration-500 transform hover:-translate-y-1' : ''
  } ${className}`;

  const content = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={baseClasses}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );

  if (link) {
    return <Link to={link}>{content}</Link>;
  }

  return content;
};

export const CardImage = ({ src, alt, className = '', overlay = false }) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* [GANTI: Ganti placeholder dengan gambar sebenarnya] */}
      <img
        src={src || 'https://via.placeholder.com/400x300?text=Gambar'}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/400x300?text=Gambar+Tidak+Tersedia';
        }}
      />
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
      )}
    </div>
  );
};

export const CardContent = ({ children, className = '' }) => {
  return <div className={`p-6 ${className}`}>{children}</div>;
};

export const CardTitle = ({ children, className = '' }) => {
  return (
    <h3 className={`font-heading font-semibold text-xl text-primary-800 mb-2 ${className}`}>
      {children}
    </h3>
  );
};

export const CardDescription = ({ children, className = '' }) => {
  return (
    <p className={`text-primary-600 text-sm leading-relaxed ${className}`}>
      {children}
    </p>
  );
};

export const CardBadge = ({ children, variant = 'primary', className = '' }) => {
  const variants = {
    primary: 'bg-forest-100 text-forest-700',
    secondary: 'bg-primary-100 text-primary-700',
    cream: 'bg-cream-200 text-primary-700',
  };

  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};

export default Card;
