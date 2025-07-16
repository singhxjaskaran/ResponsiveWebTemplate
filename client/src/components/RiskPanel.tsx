import { RiskCost } from '@shared/schema';
import { Gavel, Shield, TrendingUp } from 'lucide-react';

interface RiskPanelProps {
  riskCost: RiskCost;
}

export function RiskPanel({ riskCost }: RiskPanelProps) {
  const metrics = [
    {
      title: 'Audit Penalty',
      value: riskCost.auditPenalty,
      description: 'Projected regulatory fines for compliance gaps',
      icon: Gavel,
      color: 'text-red-600',
    },
    {
      title: 'Breach Exposure',
      value: riskCost.breachExposure,
      description: 'Estimated impact of PII data breach',
      icon: Shield,
      color: 'text-amber-600',
    },
    {
      title: 'Cost Optimization',
      value: riskCost.costOptimisation,
      description: 'Annual savings from tool rationalization',
      icon: TrendingUp,
      color: 'text-emerald-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {metrics.map((metric) => (
        <div key={metric.title} className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900">{metric.title}</h3>
            <metric.icon className={`w-5 h-5 ${metric.color}`} />
          </div>
          <div className={`text-3xl font-bold ${metric.color} mb-2`}>
            {metric.value}
          </div>
          <p className="text-sm text-slate-600">{metric.description}</p>
        </div>
      ))}
    </div>
  );
}
