import type { Subject } from '../types';
import { DotProgress } from './DotProgress';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface SubjectProgressRowProps {
  subject: Subject;
  className?: string;
}

export function SubjectProgressRow({ subject, className }: SubjectProgressRowProps) {
  const isComplete = subject.completedTodaySessions >= subject.dailyTargetSessions;

  return (
    <div
      className={twMerge(
        clsx(
          'flex items-center justify-between p-3 rounded-lg border transition-colors',
          isComplete ? 'bg-highlight border-border' : 'bg-surface border-border hover:border-secondary',
          className
        )
      )}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: subject.colorHex || '#1A1A1A' }}
        />
        <span className="font-medium text-sm text-primary">{subject.name}</span>
      </div>

      <div className="flex items-center gap-4">
        <DotProgress
          total={subject.completedTodaySessions}
          completed={subject.completedTodaySessions}
          target={subject.dailyTargetSessions}
          colorHex={subject.colorHex}
          size="sm"
        />
        <span className="text-xs font-mono text-secondary w-8 text-right">
          {subject.completedTodaySessions}/{subject.dailyTargetSessions}
        </span>
      </div>
    </div>
  );
}
