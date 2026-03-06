import { ScreenHeader } from '../components/ScreenHeader';
import { StatCard } from '../components/StatCard';
import { mockSubjects } from '../data/mockData';

export function Analytics() {
  const totalSessionsThisWeek = 145;
  const deepWorkPercentage = 82;

  return (
    <div className="p-8 max-w-[1400px] mx-auto animate-in fade-in duration-300">
      <ScreenHeader
        title="Analytics"
        description="Understand your learning patterns."
      >
        <div className="flex gap-2 bg-highlight p-1 rounded-lg border border-border">
          <button className="px-3 py-1.5 rounded-md bg-surface shadow-sm text-sm font-medium text-primary">Week</button>
          <button className="px-3 py-1.5 rounded-md text-sm font-medium text-secondary hover:text-primary transition-colors">Month</button>
        </div>
      </ScreenHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard label="Total Focus Time" value="45h 30m" trend={{ value: '2h', isPositive: true }} />
        <StatCard label="Deep Work Score" value={`${deepWorkPercentage}%`} trend={{ value: '5%', isPositive: true }} />
        <StatCard label="Sessions Completed" value={totalSessionsThisWeek} trend={{ value: '12', isPositive: false }} />
        <StatCard label="Longest Streak" value="14" unit="days" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="machined-card min-h-[300px] flex flex-col">
          <h3 className="font-semibold text-primary mb-6">Subject Distribution</h3>
          <div className="flex-1 flex flex-col gap-4">
            {mockSubjects.map(subject => (
              <div key={subject.id} className="flex items-center gap-4">
                <span className="w-24 text-sm font-medium text-secondary truncate">{subject.name}</span>
                <div className="flex-1 h-3 bg-highlight rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(100, (subject.totalSessions / 100) * 100)}%`,
                      backgroundColor: subject.colorHex
                    }}
                  />
                </div>
                <span className="w-12 text-right text-xs font-mono font-bold text-primary">{subject.totalSessions}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="machined-card min-h-[300px] flex flex-col">
          <h3 className="font-semibold text-primary mb-6">Weekly Trend</h3>
          <div className="flex-1 flex items-end justify-between gap-2 px-2 pb-6 pt-4 border-b border-border relative">
            {/* Simple bar chart mock */}
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => {
              const height = [40, 65, 80, 50, 90, 30, 75][idx];
              return (
                <div key={day} className="flex flex-col items-center gap-2 group w-full">
                  <div className="w-full max-w-[40px] bg-highlight rounded-t-sm relative group-hover:bg-border transition-colors h-[200px] flex items-end">
                    <div
                      className="w-full bg-primary rounded-t-sm transition-all duration-500 group-hover:bg-accent"
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-secondary">{day}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
