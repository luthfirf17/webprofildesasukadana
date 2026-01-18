import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const Card = ({
  children,
  className = '',
  hoverable = true,
  link = null,
  onClick = null,
  tilt3D = false,
}) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e) => {
    if (!tilt3D) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    
    setMousePosition({ x, y });
  };

  const handleMouseEnter = () => setIsHovering(true);
  const handleMouseLeave = () => {
    setIsHovering(false);
    setMousePosition({ x: 0.5, y: 0.5 });
  };

  const tiltStyle = tilt3D && isHovering
    ? {
        transform: `perspective(1000px) rotateX(${(mousePosition.y - 0.5) * -10}deg) rotateY(${(mousePosition.x - 0.5) * 10}deg) scale3d(1.02, 1.02, 1.02)`,
      }
    : {};

  const baseClasses = `bg-white rounded-2xl overflow-hidden group ${
    hoverable ? 'hover:shadow-elevated transition-all duration-500' : ''
  } ${className}`;

  const content = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={baseClasses}
      style={tiltStyle}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  );

  if (link) {
    return <Link to={link}>{content}</Link>;
  }

  return content;
};

export const CardImage = ({ src, alt, className = '', overlay = false, zoom = true }) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* [GANTI: Ganti placeholder dengan gambar sebenarnya] */}
      <motion.img
        whileHover={zoom ? { scale: 1.1 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
        src={src || 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23f5e8d3" width="400" height="300"/%3E%3Ctext fill="%23b8895a" font-family="Arial" font-size="18" text-anchor="middle" x="200" y="150" dy=".3em"%3EGambar%3C/text%3E%3C/svg%3E'}
        alt={alt}
        className="w-full h-full object-cover"
        onError={(e) => {
          e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23f5e8d3" width="400" height="300"/%3E%3Ctext fill="%23b8895a" font-family="Arial" font-size="16" text-anchor="middle" x="200" y="150" dy=".3em"%3EGambar Tidak Tersedia%3C/text%3E%3C/svg%3E';
        }}
      />
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
      )}
      {zoom && (
        <div className="absolute inset-0 bg-forest-600/0 group-hover:bg-forest-600/10 transition-colors duration-300"></div>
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
