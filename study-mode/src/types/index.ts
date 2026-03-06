export type PomodoroMode = 'focus' | 'shortBreak' | 'longBreak';
export type PostureMode = 'sit' | 'stand';

export interface Subject {
  id: string;
  name: string;
  totalSessions: number;
  dailyTargetSessions: number;
  completedTodaySessions: number;
  colorHex?: string;
}

export interface Task {
  id: string;
  title: string;
  subjectId?: string;
  projectId?: string;
  estimatedPomodoros: number;
  completedPomodoros: number;
  status: 'todo' | 'doing' | 'blocked' | 'done';
  timeBlockStart?: string;
  timeBlockEnd?: string;
  dueDate?: string;
  priority?: 'low' | 'medium' | 'high';
}

export interface Habit {
  id: string;
  name: string;
  completedToday: boolean;
  streak: number;
}

export interface Session {
  id: string;
  subjectId: string;
  taskId?: string;
  durationMinutes: number;
  mode: PomodoroMode;
  posture: PostureMode;
  timestamp: string; // ISO string
  notes?: string;
}

export interface Course {
  id: string;
  title: string;
  provider: string;
  completionPercentage: number;
  totalModules: number;
  currentLessonId: string;
  subjectId?: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  durationStr: string;
  status: 'not_started' | 'in_progress' | 'completed';
  currentTimestampStr?: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  subjectId?: string;
  currentPage: number;
  totalPages: number;
}

export interface Project {
  id: string;
  title: string;
  type: string;
  progressPercentage: number;
  phase: string;
  dueDate: string;
  subjectId?: string;
  description: string;
}

export interface ResumeItem {
  id: string;
  type: 'course' | 'book' | 'project';
  title: string;
  currentPoint: string;
  linkedId: string; // The ID of the actual course/book/project
}
