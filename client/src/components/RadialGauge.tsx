import { useState } from 'react';
import { motion } from 'framer-motion';

interface RadialGaugeProps {
  title: string;
  score: number;
}

const colorMap = {
  1: { bg: 'bg-slate-100', text: 'text-slate-800', ring: 'stroke-slate-400', label: 'Initial' },
  2: { bg: 'bg-red-100', text: 'text-red-800', ring: 'stroke-red-500', label: 'Repeatable' },
  3: { bg: 'bg-amber-100', text: 'text-amber-800', ring: 'stroke-amber-500', label: 'Defined' },
  4: { bg: 'bg-blue-100', text: 'text-blue-800', ring: 'stroke-blue-500', label: 'Managed' },
  5: { bg: 'bg-emerald-100', text: 'text-emerald-800', ring: 'stroke-emerald-500', label: 'Optimized' },
};

const tooltipMap = {
  1: 'Initial - Ad hoc processes with limited documentation',
  2: 'Repeatable - Basic processes with some automation',
  3: 'Defined - Documented processes with standard procedures',
  4: 'Managed - Quantitatively managed with metrics',
  5: 'Optimized - Continuously improving processes',
};

export function RadialGauge({ title, score }: RadialGaugeProps) {
  const [showTooltip, setShowTooltip] = useState(false);
  const colors = colorMap[score as keyof typeof colorMap];
  const percentage = (score / 5) * 100;
  const circumference = 2 * Math.PI * 50;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="text-center">
      <div className="relative w-40 h-40 mx-auto mb-4">
        <div 
          className="relative cursor-pointer"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        >
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
            {/* Background circle */}
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="#f1f5f9"
              strokeWidth="8"
            />
            {/* Progress circle */}
            <motion.circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
              className={colors.ring}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1, delay: 0.5 }}
              style={{
                strokeDasharray,
              }}
            />
          </svg>
          
          {/* Score text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold text-slate-900">{score}</span>
          </div>
          
          {/* Tooltip */}
          {showTooltip && (
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-slate-900 text-white text-sm rounded-md shadow-lg max-w-xs z-10">
              {tooltipMap[score as keyof typeof tooltipMap]}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-900"></div>
            </div>
          )}
        </div>
      </div>
      
      <h3 className="font-semibold text-slate-900 mb-2">{title}</h3>
      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${colors.bg} ${colors.text}`}>
        <span className={`w-2 h-2 ${colors.ring.replace('stroke', 'bg')} rounded-full mr-2`}></span>
        Level {score} - {colors.label}
      </div>
    </div>
  );
}
