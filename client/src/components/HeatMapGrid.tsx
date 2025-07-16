import { Clause } from '@shared/schema';
import { useReportStore } from '../stores/reportStore';
import { cn } from '@/lib/utils';

interface HeatMapGridProps {
  clauses: Clause[];
}

const statusConfig = {
  implemented: {
    bg: 'bg-emerald-500',
    text: 'text-white',
    label: 'Compliant',
  },
  partial: {
    bg: 'bg-amber-400',
    text: 'text-white',
    label: 'In-Progress',
  },
  missing: {
    bg: 'bg-red-500',
    text: 'text-white',
    label: 'NC',
  },
};

export function HeatMapGrid({ clauses }: HeatMapGridProps) {
  const { setSelectedClause, setEvidenceDrawerOpen } = useReportStore();

  const handleClauseClick = (clause: Clause) => {
    setSelectedClause(clause);
    setEvidenceDrawerOpen(true);
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 p-4">
      {clauses.map((clause) => {
        const config = statusConfig[clause.status];
        
        return (
          <div
            key={clause.clauseId}
            onClick={() => handleClauseClick(clause)}
            className={cn(
              "w-28 h-24 rounded-lg border-2 border-slate-300 cursor-pointer transition-all duration-200",
              "hover:scale-105 hover:shadow-lg hover:border-slate-400",
              "flex flex-col items-center justify-center p-2 text-center",
              config.bg,
              config.text
            )}
            style={{ width: '110px', height: '90px' }}
          >
            <div className="text-xs font-bold mb-1 leading-tight">
              {clause.clauseId}
            </div>
            <div className="text-xs font-medium leading-tight overflow-hidden">
              {clause.label.length > 20 ? clause.label.substring(0, 18) + '...' : clause.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}
