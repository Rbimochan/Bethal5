import { useState } from 'react';
import { ScreenHeader } from '../components/ScreenHeader';
import { mockSessions, mockSubjects } from '../data/mockData';
import { format, parseISO } from 'date-fns';
import { Clock, Filter } from 'lucide-react';

export function History() {
  const [filter, setFilter] = useState('all');

  const getSubjectColor = (id: string) => mockSubjects.find(s => s.id === id)?.colorHex || '#1A1A1A';
  const getSubjectName = (id: string) => mockSubjects.find(s => s.id === id)?.name || 'Unknown';

  const filteredSessions = filter === 'all'
    ? mockSessions
    : mockSessions.filter(s => s.subjectId === filter);

  return (
    <div className="p-8 max-w-[1400px] mx-auto animate-in fade-in duration-300">
      <ScreenHeader
        title="History"
        description="Your study timeline."
      >
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-secondary" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="minimal-input w-auto py-1.5"
          >
            <option value="all">All Subjects</option>
            {mockSubjects.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>
      </ScreenHeader>

      <div className="machined-card mb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x divide-border">
          <div>
            <div className="text-3xl font-semibold tracking-tighter text-primary">{filteredSessions.length}</div>
            <div className="text-sm font-medium text-secondary mt-1">Sessions Today</div>
          </div>
          <div>
            <div className="text-3xl font-semibold tracking-tighter text-primary">
              {filteredSessions.reduce((acc, s) => acc + s.durationMinutes, 0)}m
            </div>
            <div className="text-sm font-medium text-secondary mt-1">Total Focus Time</div>
          </div>
          <div className="hidden md:block">
            <div className="text-3xl font-semibold tracking-tighter text-emerald-600">85%</div>
            <div className="text-sm font-medium text-secondary mt-1">Deep Work Score</div>
          </div>
          <div className="hidden md:block">
            <div className="text-3xl font-semibold tracking-tighter text-accent">5</div>
            <div className="text-sm font-medium text-secondary mt-1">Day Streak</div>
          </div>
        </div>
      </div>

      <div className="relative border-l-2 border-border ml-6 space-y-8">
        {filteredSessions.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).map(session => (
          <div key={session.id} className="relative pl-8 group">
            <div
              className="absolute w-4 h-4 rounded-full border-2 border-surface -left-[9px] top-1.5 shadow-sm transition-transform group-hover:scale-125"
              style={{ backgroundColor: getSubjectColor(session.subjectId) }}
            />

            <div className="machined-card !p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group-hover:border-primary/20 transition-colors">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-sm font-mono font-bold text-primary">
                    {format(parseISO(session.timestamp), 'h:mm a')}
                  </span>
                  <span className="px-2 py-0.5 rounded text-xs font-medium border border-border bg-highlight text-primary">
                    {getSubjectName(session.subjectId)}
                  </span>
                  <span className="text-xs font-medium text-secondary uppercase tracking-wider">
                    {session.mode}
                  </span>
                </div>
                <h4 className="text-base font-medium text-primary">
                  {session.durationMinutes} minutes focused study
                </h4>
                {session.notes && (
                  <p className="text-sm text-secondary mt-2 border-l-2 border-border pl-2 italic">
                    {session.notes}
                  </p>
                )}
              </div>

              <div className="flex flex-col items-end gap-2">
                <span className="flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium border border-border bg-surface text-secondary">
                  <Clock className="w-3.5 h-3.5" />
                  {session.posture}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
