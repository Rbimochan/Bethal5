import type { Subject, Habit, Task, Course, Book, Project, ResumeItem, Session } from '../types';

export const mockSubjects: Subject[] = [
  { id: 'sub-1', name: 'Math', totalSessions: 42, dailyTargetSessions: 4, completedTodaySessions: 3, colorHex: '#EF4444' },
  { id: 'sub-2', name: 'Python', totalSessions: 89, dailyTargetSessions: 3, completedTodaySessions: 2, colorHex: '#3B82F6' },
  { id: 'sub-3', name: 'Machine Learning', totalSessions: 12, dailyTargetSessions: 2, completedTodaySessions: 0, colorHex: '#10B981' },
  { id: 'sub-4', name: 'Reading', totalSessions: 65, dailyTargetSessions: 1, completedTodaySessions: 1, colorHex: '#F59E0B' },
  { id: 'sub-5', name: 'Guitar', totalSessions: 200, dailyTargetSessions: 1, completedTodaySessions: 0, colorHex: '#8B5CF6' },
];

export const mockHabits: Habit[] = [
  { id: 'hab-1', name: 'Math', completedToday: true, streak: 12 },
  { id: 'hab-2', name: 'Python', completedToday: false, streak: 4 },
  { id: 'hab-3', name: 'Journal', completedToday: false, streak: 8 },
  { id: 'hab-4', name: 'Gym', completedToday: true, streak: 2 },
  { id: 'hab-5', name: 'Guitar', completedToday: false, streak: 45 },
];

export const mockPlannerTasks: Task[] = [
  { id: 'tsk-1', title: 'Review Calculus Ch4', subjectId: 'sub-1', estimatedPomodoros: 2, completedPomodoros: 2, status: 'done', timeBlockStart: '09:00', timeBlockEnd: '10:00' },
  { id: 'tsk-2', title: 'Data Preprocessing Lab', subjectId: 'sub-3', estimatedPomodoros: 3, completedPomodoros: 1, status: 'doing', timeBlockStart: '10:30', timeBlockEnd: '12:00' },
  { id: 'tsk-3', title: 'Read Linear Algebra', subjectId: 'sub-1', estimatedPomodoros: 1, completedPomodoros: 0, status: 'todo', timeBlockStart: '13:00', timeBlockEnd: '13:30' },
  { id: 'tsk-4', title: 'Build UI Phase', projectId: 'proj-1', estimatedPomodoros: 4, completedPomodoros: 0, status: 'todo', timeBlockStart: '14:00', timeBlockEnd: '16:00' },
];

export const mockResumeItems: ResumeItem[] = [
  { id: 'res-1', type: 'course', title: 'Linear Algebra', currentPoint: 'Video 4 (12:35)', linkedId: 'crs-1' },
  { id: 'res-2', type: 'book', title: 'Calculus', currentPoint: 'Page 142', linkedId: 'bk-1' },
  { id: 'res-3', type: 'project', title: 'DoMath', currentPoint: 'UI Phase', linkedId: 'proj-1' },
];

export const mockCourses: Course[] = [
  {
    id: 'crs-1',
    title: 'Linear Algebra Foundations',
    provider: 'MIT OpenCourseWare',
    completionPercentage: 35,
    totalModules: 12,
    currentLessonId: 'les-4',
    subjectId: 'sub-1',
    lessons: [
      { id: 'les-1', title: 'Vectors and Linear Combinations', durationStr: '45:00', status: 'completed' },
      { id: 'les-2', title: 'Lengths and Dot Products', durationStr: '50:00', status: 'completed' },
      { id: 'les-3', title: 'Matrices', durationStr: '48:30', status: 'completed' },
      { id: 'les-4', title: 'Solving Linear Equations', durationStr: '55:00', status: 'in_progress', currentTimestampStr: '12:35' },
      { id: 'les-5', title: 'Factorization into A = LU', durationStr: '42:15', status: 'not_started' },
    ]
  },
  {
    id: 'crs-2',
    title: 'Python OOP Mastery',
    provider: 'Udemy',
    completionPercentage: 80,
    totalModules: 5,
    currentLessonId: 'les-22',
    subjectId: 'sub-2',
    lessons: []
  }
];

export const mockBooks: Book[] = [
  { id: 'bk-1', title: 'Calculus', author: 'Michael Spivak', subjectId: 'sub-1', currentPage: 142, totalPages: 680 },
  { id: 'bk-2', title: 'Linear Algebra Done Right', author: 'Sheldon Axler', subjectId: 'sub-1', currentPage: 45, totalPages: 340 },
  { id: 'bk-3', title: 'Python Crash Course', author: 'Eric Matthes', subjectId: 'sub-2', currentPage: 420, totalPages: 544 },
];

export const mockProjects: Project[] = [
  { id: 'proj-1', title: 'DoMath', type: 'App', progressPercentage: 60, phase: 'Development', dueDate: '2025-05-01', subjectId: 'sub-1', description: 'A practice platform for generating math worksheets.' },
  { id: 'proj-2', title: 'Student Helper OS', type: 'System', progressPercentage: 15, phase: 'Planning', dueDate: '2025-08-15', description: 'Personal student operating system for tracking everything.' },
  { id: 'proj-3', title: 'Reactive Notes', type: 'Library', progressPercentage: 90, phase: 'Testing', dueDate: '2025-04-10', subjectId: 'sub-2', description: 'A lightweight markdown parser for my own notes.' },
];

export const mockSessions: Session[] = [
  { id: 'ses-1', subjectId: 'sub-1', durationMinutes: 25, mode: 'focus', posture: 'sit', timestamp: new Date(Date.now() - 3600000 * 3).toISOString() },
  { id: 'ses-2', subjectId: 'sub-1', durationMinutes: 25, mode: 'focus', posture: 'sit', timestamp: new Date(Date.now() - 3600000 * 2.5).toISOString() },
  { id: 'ses-3', subjectId: 'sub-3', durationMinutes: 25, mode: 'focus', posture: 'stand', timestamp: new Date(Date.now() - 3600000 * 1.5).toISOString() },
  { id: 'ses-4', subjectId: 'sub-4', durationMinutes: 25, mode: 'focus', posture: 'sit', timestamp: new Date(Date.now() - 3600000 * 0.5).toISOString() },
];
