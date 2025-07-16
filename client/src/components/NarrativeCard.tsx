import { cn } from '@/lib/utils';

interface NarrativeCardProps {
  title: string;
  content: string;
  borderColor: string;
}

export function NarrativeCard({ title, content, borderColor }: NarrativeCardProps) {
  return (
    <div className={cn("bg-white rounded-lg border border-slate-200 p-6 border-l-4", borderColor)}>
      <h3 className="text-lg font-semibold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-700 leading-relaxed">{content}</p>
    </div>
  );
}
