import type { LucideIcon } from "lucide-react";
import { LayoutGrid, Calendar, Clock, BarChart2, Library, BookOpen, FolderKanban, Settings } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface NavItem {
  name: string;
  path: string;
  icon: LucideIcon;
}

const navItems: NavItem[] = [
  { name: 'Today', path: '/', icon: LayoutGrid },
  { name: 'Planner', path: '/planner', icon: Calendar },
  { name: 'History', path: '/history', icon: Clock },
  { name: 'Analytics', path: '/analytics', icon: BarChart2 },
  { name: 'Courses', path: '/courses', icon: Library },
  { name: 'Books', path: '/books', icon: BookOpen },
  { name: 'Projects', path: '/projects', icon: FolderKanban },
  { name: 'Settings', path: '/settings', icon: Settings },
];

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-border bg-surface h-screen flex flex-col py-6 px-4">
      <div className="flex items-center gap-2 mb-10 px-2">
        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-surface"></div>
        </div>
        <span className="font-sans font-semibold text-lg tracking-tight">StudyMode</span>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              twMerge(
                clsx(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary text-surface'
                    : 'text-secondary hover:bg-highlight hover:text-primary'
                )
              )
            }
          >
            <item.icon className="w-4 h-4" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-border px-2">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-highlight flex items-center justify-center text-xs font-mono font-medium border border-border">
            S
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium">Student</span>
            <span className="text-xs text-secondary">OS Active</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
