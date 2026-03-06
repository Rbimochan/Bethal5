export function TopBar() {
  return (
    <header className="h-16 border-b border-border bg-surface flex items-center justify-between px-8 z-10 sticky top-0">
      <div className="flex items-center gap-4">
        {/* Placeholder for left-side topbar elements, e.g. search or breadcrumbs */}
        <span className="text-sm font-medium text-secondary">Dashboard</span>
      </div>

      <div className="flex items-center gap-4">
        {/* Minimal status indicators */}
        <div className="flex items-center gap-2 bg-highlight px-3 py-1.5 rounded-full border border-border">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
          <span className="text-xs font-mono font-medium text-primary tracking-wider uppercase">Focus Mode</span>
        </div>
      </div>
    </header>
  );
}
