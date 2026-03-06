import type { ResumeItem } from '../types';
import { Play } from 'lucide-react';

interface ResumeCardProps {
  item: ResumeItem;
  onResume: (id: string) => void;
}

export function ResumeCard({ item, onResume }: ResumeCardProps) {
  const iconBgColors = {
    course: 'bg-blue-100 text-blue-600',
    book: 'bg-amber-100 text-amber-600',
    project: 'bg-emerald-100 text-emerald-600',
  };

  return (
    <div className="flex items-center justify-between p-4 bg-surface border border-border rounded-xl shadow-sm hover:shadow-md transition-shadow group">
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg uppercase ${iconBgColors[item.type]}`}>
          {item.type.charAt(0)}
        </div>
        <div>
          <span className="text-xs font-mono font-medium text-secondary uppercase tracking-wider mb-0.5 block">
            {item.type}
          </span>
          <h3 className="text-sm font-semibold text-primary truncate max-w-[200px]">
            {item.title}
          </h3>
          <p className="text-xs text-secondary mt-1">
            {item.currentPoint}
          </p>
        </div>
      </div>
      <button
        onClick={() => onResume(item.id)}
        className="w-8 h-8 rounded-full bg-highlight flex items-center justify-center text-primary hover:bg-primary hover:text-surface transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
        aria-label={`Resume ${item.title}`}
      >
        <Play className="w-4 h-4 ml-0.5" />
      </button>
    </div>
  );
}
