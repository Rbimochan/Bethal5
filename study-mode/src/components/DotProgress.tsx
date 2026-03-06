import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface DotProgressProps {
  total: number;
  completed: number;
  target?: number;
  colorHex?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function DotProgress({ total, completed, target, colorHex = '#1A1A1A', size = 'md', className }: DotProgressProps) {
  const sizeClasses = {
    sm: 'w-1.5 h-1.5',
    md: 'w-2 h-2',
    lg: 'w-3 h-3',
  };

  const dots = [];
  const maxDots = Math.max(total, target || 0);

  for (let i = 0; i < maxDots; i++) {
    const isCompleted = i < completed;
    const isTarget = target && i < target && !isCompleted;

    dots.push(
      <div
        key={i}
        className={twMerge(
          clsx(
            sizeClasses[size],
            'rounded-full transition-colors duration-300 border',
            isCompleted
              ? 'border-transparent'
              : isTarget
              ? 'border-border bg-transparent opacity-50'
              : 'border-border bg-transparent opacity-20'
          )
        )}
        style={{
          backgroundColor: isCompleted ? colorHex : undefined,
          borderColor: isCompleted ? colorHex : undefined,
        }}
      />
    );
  }

  return (
    <div className={twMerge(clsx('flex items-center gap-1.5', className))}>
      {dots}
    </div>
  );
}
