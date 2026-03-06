interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  className?: string;
}

export function StatCard({ label, value, unit, trend, className }: StatCardProps) {
  return (
    <div className={`machined-card ${className || ''}`}>
      <span className="text-sm font-medium text-secondary mb-2">{label}</span>
      <div className="flex items-baseline gap-1 mt-auto">
        <span className="text-3xl font-semibold tracking-tighter text-primary">
          {value}
        </span>
        {unit && <span className="text-sm font-medium text-secondary">{unit}</span>}
      </div>
      {trend && (
        <div className={`mt-2 flex items-center gap-1 text-xs font-medium ${trend.isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
          {trend.isPositive ? '↑' : '↓'} {trend.value}
        </div>
      )}
    </div>
  );
}
