import { useState } from 'react';
import { ScreenHeader } from '../components/ScreenHeader';
import { TimerCard } from '../components/TimerCard';
import { SubjectProgressRow } from '../components/SubjectProgressRow';
import { ResumeCard } from '../components/ResumeCard';
import { StatCard } from '../components/StatCard';
import { HabitChip } from '../components/HabitChip';
import { JournalCard } from '../components/JournalCard';
import { mockSubjects, mockHabits, mockResumeItems, mockPlannerTasks } from '../data/mockData';
import { CheckCircle2, Circle } from 'lucide-react';

export function Today() {
  const [habits, setHabits] = useState(mockHabits);

  const toggleHabit = (id: string) => {
    setHabits(habits.map(h =>
      h.id === id ? { ...h, completedToday: !h.completedToday } : h
    ));
  };

  const todayTasks = mockPlannerTasks.filter(t => t.timeBlockStart).sort((a, b) => (a.timeBlockStart! > b.timeBlockStart! ? 1 : -1)).slice(0, 3);

  return (
    <div className="p-8 max-w-[1400px] mx-auto animate-in fade-in duration-300">
      <ScreenHeader
        title="Today"
        description="Let's focus. You have 3 study targets remaining."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-6">
        <TimerCard />

        <div className="flex flex-col gap-4">
          <StatCard
            label="Focus Time Today"
            value="2h 15m"
            trend={{ value: '15m', isPositive: true }}
            className="flex-1"
          />
          <StatCard
            label="Current Streak"
            value="12 days"
            className="flex-1"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
        <div className="machined-card">
          <h3 className="font-semibold text-primary mb-4">Subject Progress</h3>
          <div className="flex flex-col gap-3">
            {mockSubjects.map(subject => (
              <SubjectProgressRow key={subject.id} subject={subject} />
            ))}
          </div>
        </div>

        <div className="machined-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-primary">Schedule Preview</h3>
            <span className="text-xs font-mono font-medium bg-highlight px-2 py-1 rounded text-secondary border border-border">
              {todayTasks.length} tasks
            </span>
          </div>
          <div className="flex flex-col gap-3 h-full">
            {todayTasks.map(task => (
              <div key={task.id} className="flex items-start gap-3 p-3 rounded-lg border border-border bg-surface hover:bg-highlight transition-colors group cursor-pointer">
                <div className="mt-0.5 text-secondary group-hover:text-primary transition-colors">
                  {task.status === 'done' ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <Circle className="w-4 h-4" />}
                </div>
                <div className="flex-1">
                  <h4 className={`text-sm font-medium ${task.status === 'done' ? 'text-secondary line-through' : 'text-primary'}`}>
                    {task.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    {task.timeBlockStart && (
                      <span className="text-xs font-mono text-secondary">
                        {task.timeBlockStart} - {task.timeBlockEnd}
                      </span>
                    )}
                    {task.subjectId && (
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" title="Linked Subject" />
                    )}
                  </div>
                </div>
              </div>
            ))}
            {todayTasks.length === 0 && (
              <div className="flex-1 flex items-center justify-center text-sm text-secondary border-2 border-dashed border-border rounded-lg">
                No scheduled tasks today.
              </div>
            )}
          </div>
        </div>

        <div className="machined-card">
          <h3 className="font-semibold text-primary mb-4">Finish What You Started</h3>
          <div className="flex flex-col gap-3">
            {mockResumeItems.map(item => (
              <ResumeCard
                key={item.id}
                item={item}
                onResume={(id) => console.log('Resuming', id)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <div className="machined-card col-span-1 md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-primary">Daily Habits</h3>
            <span className="text-xs font-medium text-secondary">
              {habits.filter(h => h.completedToday).length} / {habits.length}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {habits.map(habit => (
              <HabitChip
                key={habit.id}
                habit={habit}
                onClick={toggleHabit}
              />
            ))}
          </div>
        </div>

        <JournalCard />
      </div>
    </div>
  );
}
