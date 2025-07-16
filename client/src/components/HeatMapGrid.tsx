import { Clause } from '@shared/schema';
import { useReportStore } from '../stores/reportStore';
import { cn } from '@/lib/utils';

interface HeatMapGridProps {
  clauses: Clause[];
}

const statusConfig = {
  implemented: {
    bg: 'bg-emerald-100',
    text: 'text-emerald-800',
    dot: 'bg-emerald-500',
    label: 'Implemented',
  },
  partial: {
    bg: 'bg-amber-100',
    text: 'text-amber-800',
    dot: 'bg-amber-500',
    label: 'Partial',
  },
  missing: {
    bg: 'bg-red-100',
    text: 'text-red-800',
    dot: 'bg-red-500',
    label: 'Missing',
  },
};

export function HeatMapGrid({ clauses }: HeatMapGridProps) {
  const { setSelectedClause, setEvidenceDrawerOpen } = useReportStore();

  const handleClauseClick = (clause: Clause) => {
    setSelectedClause(clause);
    setEvidenceDrawerOpen(true);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {clauses.map((clause) => {
        const config = statusConfig[clause.status];
        
        return (
          <div
            key={clause.clauseId}
            onClick={() => handleClauseClick(clause)}
            className="p-4 border border-slate-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-900">{clause.label}</span>
              <span className={cn(
                "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium",
                config.bg,
                config.text
              )}>
                <span className={cn("w-1.5 h-1.5 rounded-full mr-1", config.dot)}></span>
                {config.label}
              </span>
            </div>
            <p className="text-xs text-slate-600">{clause.clauseId}</p>
          </div>
        );
      })}
    </div>
  );
}
