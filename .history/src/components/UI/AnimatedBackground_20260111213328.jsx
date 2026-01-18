import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

/**
 * Animated Background with Particles
 */
const AnimatedBackground = ({ variant = "default", intensity = "medium" }) => {
  const [particles, setParticles] = useState([]);

  const particleCount = {
    low: 15,
    medium: 25,
    high: 40,
  };

  useEffect(() => {
    const count = particleCount[intensity] || 25;
    const newParticles = Array.from({ length: count }, (_, i) => ({
      id: i,
      size: Math.random() * 100 + 50,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, [intensity]);

  const variants = {
    default: {
      colors: ['from-primary-500/10', 'from-forest-500/10', 'from-cream-500/10'],
    },
    primary: {
      colors: ['from-primary-500/15', 'from-primary-400/10', 'from-primary-600/10'],
    },
    forest: {
      colors: ['from-forest-500/15', 'from-forest-400/10', 'from-forest-600/10'],
    },
    cultural: {
      colors: ['from-primary-500/20', 'from-forest-500/20', 'from-cream-600/20'],
    }
  };

  const colors = variants[variant]?.colors || variants.default.colors;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle, index) => (
        <motion.div
          key={particle.id}
          className={`absolute rounded-full blur-3xl ${colors[index % colors.length]} to-transparent bg-gradient-to-br`}
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          animate={{
            x: [0, Math.random() * 100 - 50, 0],
            y: [0, Math.random() * 100 - 50, 0],
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

/**
 * Floating Data Particles - untuk section statistik
 */
export const FloatingDataParticles = () => {
  const icons = ['📊', '📈', '📉', '💹', '📋', '🎯', '📍', '🏘️'];
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      {icons.map((icon, index) => (
        <motion.div
          key={index}
          className="absolute text-4xl"
          style={{
            left: `${(index * 12) % 100}%`,
            top: `${(index * 15) % 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.sin(index) * 20, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 10 + index * 2,
            repeat: Infinity,
            ease: "linear",
            delay: index * 0.5,
          }}
        >
          {icon}
        </motion.div>
      ))}
    </div>
  );
};

/**
 * Gradient Mesh Background
 */
export const GradientMesh = ({ colors = ['primary', 'forest', 'cream'] }) => {
  const colorMap = {
    primary: 'bg-primary-500/20',
    forest: 'bg-forest-500/20',
    cream: 'bg-cream-500/20',
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0">
        {colors.map((color, index) => (
          <motion.div
            key={index}
            className={`absolute w-[500px] h-[500px] rounded-full blur-3xl ${colorMap[color]}`}
            style={{
              left: `${(index * 33) % 100}%`,
              top: `${(index * 25) % 100}%`,
            }}
            animate={{
              x: [0, 100, -100, 0],
              y: [0, -100, 100, 0],
              scale: [1, 1.2, 0.8, 1],
            }}
            transition={{
              duration: 20 + index * 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
};

/**
 * Geometric Patterns Background
 */
export const GeometricPattern = () => {
  const patterns = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 80 + 40,
    rotation: Math.random() * 360,
    x: Math.random() * 100,
    y: Math.random() * 100,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
      {patterns.map((pattern) => (
        <motion.div
          key={pattern.id}
          className="absolute border-2 border-primary-500"
          style={{
            width: pattern.size,
            height: pattern.size,
            left: `${pattern.x}%`,
            top: `${pattern.y}%`,
            borderRadius: pattern.id % 3 === 0 ? '50%' : '0%',
          }}
          animate={{
            rotate: [pattern.rotation, pattern.rotation + 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

/**
 * Wave Animation Background
 */
export const WaveBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#b8895a" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#567d52" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#b8895a" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0,50 Q250,0 500,50 T1000,50 T1500,50 T2000,50 V200 H0 Z"
          fill="url(#wave-gradient)"
          animate={{
            d: [
              "M0,50 Q250,0 500,50 T1000,50 T1500,50 T2000,50 V200 H0 Z",
              "M0,50 Q250,100 500,50 T1000,50 T1500,50 T2000,50 V200 H0 Z",
              "M0,50 Q250,0 500,50 T1000,50 T1500,50 T2000,50 V200 H0 Z",
            ],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.path
          d="M0,80 Q250,30 500,80 T1000,80 T1500,80 T2000,80 V200 H0 Z"
          fill="url(#wave-gradient)"
          opacity="0.5"
          animate={{
            d: [
              "M0,80 Q250,30 500,80 T1000,80 T1500,80 T2000,80 V200 H0 Z",
              "M0,80 Q250,130 500,80 T1000,80 T1500,80 T2000,80 V200 H0 Z",
              "M0,80 Q250,30 500,80 T1000,80 T1500,80 T2000,80 V200 H0 Z",
            ],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </svg>
    </div>
  );
};

export default AnimatedBackground;
