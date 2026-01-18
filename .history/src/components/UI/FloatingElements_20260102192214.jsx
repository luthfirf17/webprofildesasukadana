import { motion } from 'framer-motion';

const FloatingElements = ({ count = 5, color = 'forest' }) => {
  const elements = Array.from({ length: count }, (_, i) => i);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {elements.map((_, index) => {
        const size = Math.random() * 100 + 50;
        const left = Math.random() * 100;
        const delay = Math.random() * 5;
        const duration = Math.random() * 10 + 15;

        return (
          <motion.div
            key={index}
            className={`absolute rounded-full blur-3xl opacity-20`}
            style={{
              width: size,
              height: size,
              left: `${left}%`,
              top: '-10%',
              background: color === 'forest' 
                ? 'radial-gradient(circle, rgba(86,125,82,0.3) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(184,137,90,0.3) 0%, transparent 70%)',
            }}
            animate={{
              y: ['0vh', '110vh'],
              x: [0, Math.random() * 100 - 50],
              scale: [1, 1.2, 1],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        );
      })}
    </div>
  );
};

export default FloatingElements;
