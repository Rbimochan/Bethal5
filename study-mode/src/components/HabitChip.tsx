import type { Habit } from '../types';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface HabitChipProps {
  habit: Habit;
  onClick: (id: string) => void;
}

export function HabitChip({ habit, onClick }: HabitChipProps) {
  return (
    <button
      onClick={() => onClick(habit.id)}
      className={twMerge(
        clsx(
          'flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm font-medium transition-colors cursor-pointer',
          habit.completedToday
            ? 'bg-primary text-surface border-primary'
            : 'bg-surface text-secondary border-border hover:border-secondary hover:bg-highlight'
        )
      )}
    >
      <div
        className={clsx(
          'w-2 h-2 rounded-full',
          habit.completedToday ? 'bg-surface' : 'bg-transparent border border-secondary'
        )}
      />
      <span>{habit.name}</span>
      {habit.streak > 0 && (
        <span
          className={clsx(
            'text-xs ml-1 font-mono opacity-70',
            habit.completedToday ? 'text-surface' : 'text-secondary'
          )}
        >
          {habit.streak}🔥
        </span>
      )}
    </button>
  );
}
