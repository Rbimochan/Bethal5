import type { ReactNode } from 'react';

interface ScreenHeaderProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

export function ScreenHeader({ title, description, children }: ScreenHeaderProps) {
  return (
    <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-primary">{title}</h1>
        {description && <p className="text-secondary mt-1">{description}</p>}
      </div>
      {children && <div className="flex items-center gap-3">{children}</div>}
    </div>
  );
}
