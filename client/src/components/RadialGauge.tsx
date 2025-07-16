import { useState } from 'react';
import { motion } from 'framer-motion';

interface RadialGaugeProps {
  title: string;
  percentage: number;
}

const getColor = (percentage: number) => {
  if (percentage === 0) return '#3b82f6'; // blue
  if (percentage <= 25) return '#ef4444'; // red
  if (percentage <= 50) return '#f97316'; // orange
  if (percentage <= 75) return '#f59e0b'; // amber
  return '#10b981'; // emerald
};

export function RadialGauge({ title, percentage }: RadialGaugeProps) {
  const [showTooltip, setShowTooltip] = useState(false);
  const color = getColor(percentage);
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="text-center bg-white rounded-lg p-6 shadow-sm border border-slate-200">
      <h3 className="text-sm font-semibold text-slate-700 mb-4">{title}</h3>
      
      <div className="relative w-32 h-32 mx-auto mb-4">
        <div 
          className="relative cursor-pointer"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        >
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
            {/* Background arc */}
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="6"
            />
            {/* Progress arc */}
            <motion.circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke={color}
              strokeWidth="6"
              strokeLinecap="round"
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1, delay: 0.2 }}
              style={{
                strokeDasharray,
              }}
            />
            {/* Needle indicator */}
            <g transform={`rotate(${(percentage / 100) * 180 - 90} 60 60)`}>
              <circle cx="60" cy="60" r="3" fill={color} />
              <line
                x1="60"
                y1="60"
                x2="60"
                y2="20"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          </svg>
          
          {/* Tooltip */}
          {showTooltip && (
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-slate-900 text-white text-sm rounded-md shadow-lg max-w-xs z-10 whitespace-nowrap">
              {title}: {percentage}%
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-900"></div>
            </div>
          )}
        </div>
      </div>
      
      <div className="text-2xl font-bold text-slate-900 mb-1">{percentage}%</div>
    </div>
  );
}
