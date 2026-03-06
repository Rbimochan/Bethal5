import { ScreenHeader } from '../components/ScreenHeader';
import { mockProjects, mockSubjects } from '../data/mockData';
import { FolderKanban, Plus } from 'lucide-react';

export function Projects() {
  const getSubjectColor = (id?: string) => mockSubjects.find(s => s.id === id)?.colorHex || '#1A1A1A';

  return (
    <div className="p-8 max-w-[1400px] mx-auto animate-in fade-in duration-300">
      <ScreenHeader
        title="Projects"
        description="Lightweight project management."
      >
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-surface rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
          <Plus className="w-4 h-4" /> New Project
        </button>
      </ScreenHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
        {mockProjects.map(project => (
          <div key={project.id} className="machined-card hover:border-secondary transition-colors group cursor-pointer relative overflow-hidden flex flex-col justify-between h-[240px]">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
              <FolderKanban className="w-24 h-24 text-primary translate-x-4 -translate-y-4" />
            </div>

            <div className="relative z-10 flex justify-between items-start mb-4">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-highlight text-primary border border-border">
                    {project.type}
                  </span>
                  {project.subjectId && (
                    <div className="flex items-center gap-1.5" title={mockSubjects.find(s => s.id === project.subjectId)?.name}>
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getSubjectColor(project.subjectId) }} />
                    </div>
                  )}
                </div>
                <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors leading-tight">
                  {project.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-secondary line-clamp-2 relative z-10">
              {project.description}
            </p>

            <div className="mt-auto pt-4 border-t border-border/50 relative z-10">
              <div className="flex items-end justify-between mb-2">
                <span className="text-xs font-mono font-bold text-secondary uppercase tracking-widest">{project.phase}</span>
                <span className="text-sm font-bold text-primary">{project.progressPercentage}%</span>
              </div>
              <div className="h-1.5 w-full bg-highlight rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-700 ease-out group-hover:bg-accent"
                  style={{ width: `${project.progressPercentage}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="machined-card overflow-hidden">
        <h3 className="font-semibold text-primary mb-6 flex items-center gap-3">
          <FolderKanban className="w-5 h-5" /> Kanban Board: {mockProjects[0].title}
        </h3>

        <div className="flex gap-6 overflow-x-auto pb-4 minimal-scrollbar">
          {['Backlog', 'Doing', 'Blocked', 'Done'].map(column => (
            <div key={column} className="flex-1 min-w-[280px] bg-highlight/50 rounded-xl p-4 border border-border/50 flex flex-col gap-4 max-h-[600px] overflow-y-auto minimal-scrollbar">
              <div className="flex items-center justify-between sticky top-0 bg-highlight/50 backdrop-blur-md pb-2 z-10">
                <h4 className="text-sm font-bold text-primary uppercase tracking-wider">{column}</h4>
                <span className="text-xs font-mono font-bold text-secondary px-2 py-1 bg-surface rounded-md border border-border shadow-sm">
                  {column === 'Backlog' ? 3 : column === 'Doing' ? 1 : column === 'Blocked' ? 0 : 5}
                </span>
              </div>

              {/* Mock Tasks for Columns */}
              {column === 'Backlog' && [1, 2, 3].map(i => (
                <div key={i} className="p-3 bg-surface border border-border rounded-lg shadow-sm hover:shadow-md hover:border-primary/20 transition-all cursor-grab active:cursor-grabbing group">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-mono font-bold text-secondary uppercase tracking-widest px-1.5 py-0.5 bg-highlight rounded border border-border">
                      TSK-{i + 10}
                    </span>
                  </div>
                  <h5 className="text-sm font-medium text-primary leading-snug mb-3 group-hover:text-accent transition-colors">Implement Task {i} Feature</h5>
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex -space-x-1">
                      <div className="w-5 h-5 rounded-full bg-primary text-surface flex items-center justify-center text-[8px] font-bold border-2 border-surface shadow-sm">J</div>
                    </div>
                    <span className="text-xs text-secondary font-mono">Est: 2</span>
                  </div>
                </div>
              ))}
              {column === 'Doing' && (
                <div className="p-3 bg-surface border border-primary/30 rounded-lg shadow-md hover:shadow-lg transition-all cursor-grab active:cursor-grabbing group relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-accent" />
                  <div className="flex justify-between items-start mb-2 ml-1">
                    <span className="text-[10px] font-mono font-bold text-accent uppercase tracking-widest px-1.5 py-0.5 bg-accent/10 rounded border border-accent/20">
                      TSK-05
                    </span>
                  </div>
                  <h5 className="text-sm font-medium text-primary leading-snug mb-3 ml-1 group-hover:text-accent transition-colors">Build Kanban UI Components</h5>
                  <div className="flex items-center justify-between mt-auto ml-1">
                    <div className="flex -space-x-1">
                      <div className="w-5 h-5 rounded-full bg-primary text-surface flex items-center justify-center text-[8px] font-bold border-2 border-surface shadow-sm">J</div>
                    </div>
                    <span className="text-xs text-secondary font-mono flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" /> In Progress
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
