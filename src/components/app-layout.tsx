'use client';

import { ReactNode } from 'react';
import { useAppStore, type AppView } from '@/store/app-store';
import {
  LayoutDashboard,
  PlusCircle,
  LogOut,
  Brain,
  ArrowLeft,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const navItems: { view: AppView; label: string; icon: ReactNode; showDuringInterview?: boolean }[] = [
  { view: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-5 w-5" /> },
];

export function AppLayout({ children }: { children: ReactNode }) {
  const { view, setView, user, logout, interview } = useAppStore();
  const isInInterview = view === 'new-interview' && interview.questions.length > 0;

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 flex-col bg-slate-900 text-white shrink-0">
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">InterviewAI</h1>
            <p className="text-[11px] text-slate-400">AI-Powered Prep</p>
          </div>
        </div>

        <Separator className="bg-slate-700/50" />

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {/* Section label */}
          <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
            History
          </p>

          {navItems.map((item) => {
            const isActive = view === item.view;
            return (
              <button
                key={item.view}
                onClick={() => {
                  if (item.view === 'new-interview' && isInInterview) {
                    const confirmed = window.confirm(
                      'You have an interview in progress. Are you sure you want to start a new one? Current progress will be lost.'
                    );
                    if (!confirmed) return;
                    useAppStore.getState().resetInterview();
                  }
                  if (item.view === 'new-interview') {
                    useAppStore.getState().resetInterview();
                  }
                  setView(item.view);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 border-l-2 ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/25 border-l-emerald-400'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white border-l-transparent hover:scale-[1.02] active:scale-[0.98]'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            );
          })}

          {/* Separator before CTA */}
          <div className="pt-4 pb-1">
            <Separator className="bg-slate-700/50" />
          </div>

          {/* New Interview CTA */}
          <Button
            onClick={() => {
              useAppStore.getState().resetInterview();
              setView('new-interview');
            }}
            className="w-full gap-2 bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/20 mt-2 cursor-pointer"
          >
            <PlusCircle className="h-4 w-4" />
            New Interview
          </Button>
        </nav>

        {/* User info at bottom */}
        <div className="px-3 pb-4">
          <Separator className="bg-slate-700/50 mb-4" />
          <div className="flex items-center gap-3 px-3 py-2">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-emerald-600 text-white text-xs font-semibold">
                {user ? getInitials(user.name) : '?'}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {user?.name || 'User'}
              </p>
              <p className="text-xs text-slate-400 truncate">
                {user?.email || ''}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-slate-400 hover:text-white hover:bg-slate-800"
              onClick={logout}
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile header */}
        <header className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200 shrink-0">
          <div className="flex items-center gap-2">
            {view !== 'dashboard' && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => setView('dashboard')}
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
            )}
            <Brain className="h-5 w-5 text-emerald-600" />
            <span className="font-semibold text-slate-900">
              {view === 'dashboard' && 'Dashboard'}
              {view === 'new-interview' && 'New Interview'}
              {view === 'results' && 'Results'}
              {view === 'session-detail' && 'Session Detail'}
            </span>
          </div>
          <Avatar className="h-7 w-7">
            <AvatarFallback className="bg-emerald-600 text-white text-[10px] font-semibold">
              {user ? getInitials(user.name) : '?'}
            </AvatarFallback>
          </Avatar>
        </header>

        {/* Mobile bottom nav */}
        <nav className="md:hidden flex items-center justify-around py-2 bg-white border-t border-slate-200 shrink-0">
          <button
            onClick={() => {
              if (isInInterview) {
                const confirmed = window.confirm(
                  'You have an interview in progress. Start a new one?'
                );
                if (!confirmed) return;
                useAppStore.getState().resetInterview();
              }
              setView('dashboard');
            }}
            className={`flex flex-col items-center gap-0.5 px-4 py-1 text-xs ${
              view === 'dashboard'
                ? 'text-emerald-600'
                : 'text-slate-500'
            }`}
          >
            <LayoutDashboard className="h-5 w-5" />
            Dashboard
          </button>
          <button
            onClick={() => {
              useAppStore.getState().resetInterview();
              setView('new-interview');
            }}
            className={`flex flex-col items-center gap-0.5 px-4 py-1 text-xs ${
              view === 'new-interview'
                ? 'text-emerald-600'
                : 'text-slate-500'
            }`}
          >
            <PlusCircle className="h-5 w-5" />
            New
          </button>
          <button
            onClick={logout}
            className="flex flex-col items-center gap-0.5 px-4 py-1 text-xs text-slate-500"
          >
            <LogOut className="h-5 w-5" />
            Sign Out
          </button>
        </nav>

        {/* Content area */}
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}