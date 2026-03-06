import { ScreenHeader } from '../components/ScreenHeader';
import { mockPlannerTasks, mockSubjects, mockProjects } from '../data/mockData';
import { CheckCircle2, Circle, Clock } from 'lucide-react';

export function Planner() {
  const getSubjectColor = (id?: string) => mockSubjects.find(s => s.id === id)?.colorHex || '#1A1A1A';
  const getProjectName = (id?: string) => mockProjects.find(p => p.id === id)?.title;

  return (
    <div className="p-8 max-w-[1400px] mx-auto animate-in fade-in duration-300">
      <ScreenHeader
        title="Planner"
        description="Organize your study blocks."
      >
        <button className="px-4 py-2 bg-primary text-surface rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
          Add Task
        </button>
      </ScreenHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 machined-card flex-1 min-h-[600px]">
          <h3 className="font-semibold text-primary mb-6 flex items-center gap-2">
            <Clock className="w-5 h-5 text-secondary" /> Daily Schedule
          </h3>

          <div className="relative border-l border-border ml-4 space-y-8 pb-8">
            {mockPlannerTasks.filter(t => t.timeBlockStart).sort((a, b) => (a.timeBlockStart! > b.timeBlockStart! ? 1 : -1)).map((task) => (
              <div key={task.id} className="relative pl-8 group">
                <div className="absolute w-3 h-3 bg-surface border-2 border-primary rounded-full -left-[6.5px] top-1.5 transition-colors group-hover:bg-primary" />

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 p-4 rounded-xl border border-border bg-surface shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-sm font-mono font-bold text-primary">
                        {task.timeBlockStart} - {task.timeBlockEnd}
                      </span>
                      {task.subjectId && (
                        <span className="flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium border border-border bg-highlight">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getSubjectColor(task.subjectId) }} />
                          {mockSubjects.find(s => s.id === task.subjectId)?.name}
                        </span>
                      )}
                      {task.projectId && (
                        <span className="px-2 py-0.5 rounded text-xs font-medium border border-emerald-200 bg-emerald-50 text-emerald-700">
                          {getProjectName(task.projectId)}
                        </span>
                      )}
                    </div>
                    <h4 className={`text-base font-medium ${task.status === 'done' ? 'text-secondary line-through' : 'text-primary'}`}>
                      {task.title}
                    </h4>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex gap-1">
                      {Array.from({ length: task.estimatedPomodoros }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full border ${i < task.completedPomodoros ? 'bg-primary border-primary' : 'bg-transparent border-secondary/50'}`}
                        />
                      ))}
                    </div>
                    <button className="text-secondary hover:text-primary transition-colors">
                      {task.status === 'done' ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <Circle className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="machined-card h-fit sticky top-24">
          <h3 className="font-semibold text-primary mb-4">Unscheduled Tasks</h3>
          <div className="space-y-3">
            {mockPlannerTasks.filter(t => !t.timeBlockStart).map(task => (
              <div key={task.id} className="p-3 rounded-lg border border-dashed border-border hover:border-solid hover:bg-highlight transition-all cursor-grab active:cursor-grabbing">
                <h4 className="text-sm font-medium text-primary mb-2">{task.title}</h4>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-secondary">Est: {task.estimatedPomodoros} Poms</span>
                  {task.subjectId && (
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getSubjectColor(task.subjectId) }} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
