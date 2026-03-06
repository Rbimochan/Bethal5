import { ScreenHeader } from '../components/ScreenHeader';
import { mockCourses, mockSubjects } from '../data/mockData';
import { Play, CheckCircle2, Circle, MoreVertical } from 'lucide-react';

export function Courses() {
  const getSubjectColor = (id?: string) => mockSubjects.find(s => s.id === id)?.colorHex || '#1A1A1A';

  return (
    <div className="p-8 max-w-[1400px] mx-auto animate-in fade-in duration-300">
      <ScreenHeader
        title="Courses"
        description="Structured learning paths."
      >
        <button className="px-4 py-2 bg-surface border border-border text-primary rounded-lg text-sm font-medium hover:bg-highlight transition-colors">
          Add Course
        </button>
      </ScreenHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
        {mockCourses.map(course => (
          <div key={course.id} className="machined-card hover:border-secondary transition-colors group cursor-pointer">
            <div className="flex justify-between items-start mb-4">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-mono font-medium text-secondary uppercase tracking-wider">{course.provider}</span>
                <h3 className="text-lg font-semibold text-primary">{course.title}</h3>
              </div>
              <button className="text-secondary hover:text-primary transition-colors">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: getSubjectColor(course.subjectId) }} />
              <span className="text-sm font-medium text-secondary">
                {mockSubjects.find(s => s.id === course.subjectId)?.name || 'General'}
              </span>
            </div>

            <div className="mt-auto space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-primary">{course.completionPercentage}% Complete</span>
                <span className="font-mono text-secondary">{course.totalModules} Modules</span>
              </div>
              <div className="h-2 w-full bg-highlight rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-500 rounded-full"
                  style={{ width: `${course.completionPercentage}%`, backgroundColor: getSubjectColor(course.subjectId) }}
                />
              </div>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-highlight text-primary rounded-lg text-sm font-semibold hover:bg-primary hover:text-surface transition-colors mt-4">
                <Play className="w-4 h-4 fill-current" /> Continue
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="machined-card">
        <h3 className="font-semibold text-primary mb-6">Current Focus: {mockCourses[0].title}</h3>
        <div className="space-y-3">
          {mockCourses[0].lessons.map((lesson, idx) => (
            <div
              key={lesson.id}
              className={`flex items-center justify-between p-4 rounded-xl border transition-all ${lesson.status === 'in_progress' ? 'bg-primary text-surface border-primary shadow-md scale-[1.01]' : 'bg-surface text-primary border-border hover:border-secondary'}`}
            >
              <div className="flex items-center gap-4">
                <span className={`text-sm font-mono font-bold w-6 text-center ${lesson.status === 'in_progress' ? 'text-surface/70' : 'text-secondary'}`}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <h4 className={`text-base font-medium ${lesson.status === 'completed' ? 'text-secondary line-through' : ''}`}>
                    {lesson.title}
                  </h4>
                  <div className={`flex items-center gap-3 mt-1 text-xs font-mono ${lesson.status === 'in_progress' ? 'text-surface/80' : 'text-secondary'}`}>
                    <span>{lesson.durationStr}</span>
                    {lesson.currentTimestampStr && (
                      <span className="px-2 py-0.5 rounded bg-surface/20">Resume at {lesson.currentTimestampStr}</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                {lesson.status === 'in_progress' && (
                  <button className="flex items-center gap-2 px-4 py-1.5 bg-surface text-primary rounded-full text-xs font-bold hover:bg-highlight transition-colors">
                    <Play className="w-3.5 h-3.5 fill-current" /> Resume
                  </button>
                )}
                {lesson.status === 'completed' ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <Circle className={`w-5 h-5 ${lesson.status === 'in_progress' ? 'text-surface/30' : 'text-secondary/50'}`} />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
