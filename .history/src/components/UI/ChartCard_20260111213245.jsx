import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

/**
 * Bar Chart Component
 */
export const BarChart = ({ data, height = "300px", color = "primary" }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const maxValue = Math.max(...data.map(item => item.value));
  
  const colorClasses = {
    primary: "bg-primary-500",
    forest: "bg-forest-500",
    cream: "bg-cream-600",
  };

  return (
    <div className="space-y-4">
      {data.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
          className="relative"
        >
          <div className="flex items-center gap-4">
            <div className="min-w-[120px] text-sm font-medium text-primary-700">
              {item.label}
            </div>
            <div className="flex-1 relative">
              <div className="relative h-8 bg-cream-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(item.value / maxValue) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 0.8, ease: "easeOut" }}
                  whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                  className={`h-full ${colorClasses[color]} rounded-full relative overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-shadow`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"></div>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-white/40 to-transparent"
                    animate={{ x: hoveredIndex === index ? ['-100%', '100%'] : '-100%' }}
                    transition={{ duration: 1, repeat: hoveredIndex === index ? Infinity : 0 }}
                  />
                </motion.div>
              </div>
              {/* Percentage Tooltip */}
              <AnimatePresence>
                {hoveredIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary-900 text-white px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap z-10"
                  >
                    {((item.value / maxValue) * 100).toFixed(1)}%
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary-900 rotate-45"></div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <motion.div 
              className="min-w-[60px] text-right text-sm font-bold text-primary-900"
              animate={{ scale: hoveredIndex === index ? 1.1 : 1 }}
              transition={{ duration: 0.2 }}
            >
              {item.value.toLocaleString('id-ID')}
            </motion.div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

/**
 * Pie Chart Component (Donut Style)
 */
export const PieChart = ({ data, size = 200 }) => {
  const [hoveredSlice, setHoveredSlice] = useState(null);
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = -90; // Start from top

  const colors = [
    "#b8895a", // primary-500
    "#567d52", // forest-500
    "#d4a574", // primary-400
    "#6b9463", // forest-400
    "#9b7148", // primary-600
    "#486844", // forest-600
    "#f5e8d3", // cream-300
    "#e8d5b8", // cream-400
  ];

  const slices = data.map((item, index) => {
    const percentage = (item.value / total) * 100;
    const sliceAngle = (percentage / 100) * 360;
    
    const slice = {
      ...item,
      percentage,
      startAngle: currentAngle,
      endAngle: currentAngle + sliceAngle,
      color: colors[index % colors.length],
    };
    
    currentAngle += sliceAngle;
    return slice;
  });

  const createArcPath = (startAngle, endAngle, outerRadius, innerRadius) => {
    const start = polarToCartesian(0, 0, outerRadius, endAngle);
    const end = polarToCartesian(0, 0, outerRadius, startAngle);
    const innerStart = polarToCartesian(0, 0, innerRadius, endAngle);
    const innerEnd = polarToCartesian(0, 0, innerRadius, startAngle);
    
    const largeArc = endAngle - startAngle <= 180 ? "0" : "1";
    
    return [
      `M ${start.x} ${start.y}`,
      `A ${outerRadius} ${outerRadius} 0 ${largeArc} 0 ${end.x} ${end.y}`,
      `L ${innerEnd.x} ${innerEnd.y}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArc} 1 ${innerStart.x} ${innerStart.y}`,
      'Z'
    ].join(' ');
  };

  const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
    const angleInRadians = (angleInDegrees * Math.PI) / 180.0;
    return {
      x: centerX + (radius * Math.cos(angleInRadians)),
      y: centerY + (radius * Math.sin(angleInRadians))
    };
  };

  const outerRadius = size / 2;
  const innerRadius = outerRadius * 0.6;

  return (
    <div className="flex flex-col lg:flex-row items-center gap-8">
      {/* Chart */}
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`${-size/2} ${-size/2} ${size} ${size}`}>
          {slices.map((slice, index) => (
            <motion.path
              key={index}
              d={createArcPath(slice.startAngle, slice.endAngle, outerRadius, innerRadius)}
              fill={slice.color}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, opacity: 0.9 }}
              onMouseEnter={() => setHoveredSlice(index)}
              onMouseLeave={() => setHoveredSlice(null)}
              className="cursor-pointer transition-all"
              style={{ 
                filter: hoveredSlice !== null && hoveredSlice !== index ? 'brightness(0.7)' : 'brightness(1)',
                transformOrigin: 'center'
              }}
            />
          ))}
        </svg>
        
        {/* Center Text */}
        <motion.div 
          className="absolute inset-0 flex flex-col items-center justify-center"
          animate={{ scale: hoveredSlice !== null ? 1.05 : 1 }}
          transition={{ duration: 0.3 }}
        >
          <AnimatePresence mode="wait">
            {hoveredSlice !== null ? (
              <motion.div
                key="hovered"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="text-center"
              >
                <div className="text-2xl font-bold text-primary-900">{slices[hoveredSlice].value.toLocaleString('id-ID')}</div>
                <div className="text-xs text-primary-600 max-w-[100px] truncate">{slices[hoveredSlice].label}</div>
              </motion.div>
            ) : (
              <motion.div
                key="total"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-primary-900">{total.toLocaleString('id-ID')}</div>
                <div className="text-sm text-primary-600">Total</div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Legend */}
      <div className="flex-1 space-y-3">
        {slices.map((slice, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            onMouseEnter={() => setHoveredSlice(index)}
            onMouseLeave={() => setHoveredSlice(null)}
            whileHover={{ x: 5, scale: 1.02 }}
            className="flex items-center gap-3 cursor-pointer p-2 rounded-lg hover:bg-cream-50 transition-colors"
          >
            <div 
              className="w-4 h-4 rounded-full flex-shrink-0"
              style={{ backgroundColor: slice.color }}
            ></div>
            <div className="flex-1">
              <div className="text-sm font-medium text-primary-700">{slice.label}</div>
              <div className="text-xs text-primary-500">{slice.percentage.toFixed(1)}%</div>
            </div>
            <div className="text-sm font-bold text-primary-900">
              {slice.value.toLocaleString('id-ID')}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

/**
 * Simple Line Chart
 */
export const LineChart = ({ data, height = 300, color = "primary" }) => {
  const maxValue = Math.max(...data.map(item => item.value));
  const minValue = Math.min(...data.map(item => item.value));
  const range = maxValue - minValue;
  
  const padding = 40;
  const width = 600;
  const chartHeight = height - (padding * 2);
  const chartWidth = width - (padding * 2);

  const points = data.map((item, index) => {
    const x = padding + (index / (data.length - 1)) * chartWidth;
    const y = padding + chartHeight - ((item.value - minValue) / range) * chartHeight;
    return { x, y, ...item };
  });

  const pathD = points.map((point, index) => 
    `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
  ).join(' ');

  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${padding} ${height - padding} Z`;

  const colorClasses = {
    primary: "#b8895a",
    forest: "#567d52",
    cream: "#d4a574",
  };

  return (
    <div className="overflow-x-auto">
      <svg width={width} height={height} className="mx-auto">
        {/* Grid Lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((percent, index) => {
          const y = padding + chartHeight - (percent * chartHeight);
          return (
            <g key={index}>
              <line
                x1={padding}
                y1={y}
                x2={width - padding}
                y2={y}
                stroke="#f5e8d3"
                strokeWidth="1"
                strokeDasharray="4"
              />
              <text
                x={padding - 10}
                y={y + 5}
                textAnchor="end"
                fontSize="12"
                fill="#9b7148"
              >
                {Math.round(minValue + (range * percent))}
              </text>
            </g>
          );
        })}

        {/* Area under line */}
        <motion.path
          d={areaD}
          fill={`${colorClasses[color]}30`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        />

        {/* Line */}
        <motion.path
          d={pathD}
          fill="none"
          stroke={colorClasses[color]}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />

        {/* Points */}
        {points.map((point, index) => (
          <motion.g key={index}>
            <motion.circle
              cx={point.x}
              cy={point.y}
              r="6"
              fill={colorClasses[color]}
              stroke="white"
              strokeWidth="2"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              className="cursor-pointer hover:r-8 transition-all"
            />
            {/* Label */}
            <text
              x={point.x}
              y={height - padding + 20}
              textAnchor="middle"
              fontSize="12"
              fill="#9b7148"
            >
              {point.label}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
};

/**
 * Chart Container Card
 */
const ChartCard = ({ title, subtitle, children, className = "" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`bg-white rounded-2xl shadow-card p-6 lg:p-8 ${className}`}
    >
      {title && (
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-primary-900 mb-2">{title}</h3>
          {subtitle && (
            <p className="text-primary-600 text-sm">{subtitle}</p>
          )}
        </div>
      )}
      <div className="overflow-x-auto">
        {children}
      </div>
    </motion.div>
  );
};

export default ChartCard;
