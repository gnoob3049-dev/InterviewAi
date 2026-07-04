'use client';

import { ReactNode, useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useAppStore, type AppView } from '@/store/app-store';
import {
  LayoutDashboard,
  PlusCircle,
  LogOut,
  Brain,
  ArrowLeft,
  User,
  Mail,
  ChevronUp,
  Moon,
  Sun,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ThemeToggle } from '@/components/theme-toggle';

const navItems: { view: AppView; label: string; icon: ReactNode; showDuringInterview?: boolean }[] = [
  { view: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-5 w-5" /> },
];

export function AppLayout({ children }: { children: ReactNode }) {
  const { view, setView, user, logout, interview } = useAppStore();
  const { theme, setTheme } = useTheme();
  const isInInterview = view === 'new-interview' && interview.questions.length > 0;
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Close profile dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar — Floating Glass with Deep Midnight Indigo */}
      <aside className="hidden md:flex w-64 flex-col bg-[#0D0B1A] text-white shrink-0 relative overflow-hidden">
        {/* Subtle gradient overlay at top */}
        <div className="absolute inset-0 bg-gradient-to-b from-rose-500/5 to-transparent pointer-events-none" />

        {/* Logo */}
        <div className="relative flex items-center gap-3 px-6 py-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-orange-400 shadow-lg shadow-rose-500/30">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">InterviewAI</h1>
            <p className="text-[11px] text-rose-300/60 tracking-wide">AI-Powered Prep</p>
          </div>
        </div>

        <Separator className="bg-white/5" />

        {/* Navigation */}
        <nav className="relative flex-1 px-3 py-4 space-y-1">
          {/* Section label */}
          <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
            Navigation
          </p>

          {navItems.map((item) => {
            const isActive = view === item.view;
            return (
              <motion.button
                key={item.view}
                whileTap={{ scale: 0.97 }}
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
                    ? 'bg-gradient-to-r from-rose-500/20 to-orange-500/10 text-rose-300 border-l-rose-400 shadow-lg shadow-rose-500/10'
                    : 'text-slate-400 hover:bg-white/5 hover:text-slate-200 border-l-transparent'
                }`}
              >
                {item.icon}
                {item.label}
              </motion.button>
            );
          })}

          {/* Separator before CTA */}
          <div className="pt-6 pb-1">
            <Separator className="bg-white/5" />
          </div>

          <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
            Quick Actions
          </p>

          {/* New Interview CTA */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              useAppStore.getState().resetInterview();
              setView('new-interview');
            }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium bg-gradient-to-r from-rose-500 to-orange-400 hover:from-rose-400 hover:to-orange-300 text-white shadow-lg shadow-rose-500/25 transition-all duration-200"
          >
            <PlusCircle className="h-4 w-4" />
            New Interview
          </motion.button>
        </nav>

        {/* User info at bottom */}
        <div className="relative px-3 pb-4">
          <Separator className="bg-white/5 mb-4" />
          <div ref={profileRef} className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors"
            >
              <Avatar className="h-8 w-8 ring-2 ring-rose-500/20">
                <AvatarFallback className="bg-gradient-to-br from-rose-500 to-orange-500 text-white text-xs font-bold">
                  {user ? getInitials(user.name) : '?'}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-sm font-medium text-white truncate">
                  {user?.name || 'User'}
                </p>
                <p className="text-xs text-slate-400 truncate">
                  {user?.email || ''}
                </p>
              </div>
              <motion.div
                animate={{ rotate: profileOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronUp className="h-4 w-4 text-slate-400" />
              </motion.div>
            </button>

            {/* Profile Dropdown */}
            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -5, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -5, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute bottom-full left-0 right-0 mb-2 mx-1 bg-[#16132a] border border-white/10 rounded-xl shadow-xl overflow-hidden z-50"
                >
                  <div className="p-3 border-b border-white/10">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <User className="h-3.5 w-3.5" />
                      <span>{user?.name}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                      <Mail className="h-3.5 w-3.5" />
                      <span>{user?.email}</span>
                    </div>
                  </div>
                  <div className="p-1.5">
                    <button
                      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
                    >
                      {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
                      {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                    </button>
                    <button
                      onClick={() => {
                        setProfileOpen(false);
                        logout();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-colors"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile header — Glassmorphism */}
        <header className="md:hidden flex items-center justify-between px-4 py-3 glass shrink-0 z-10">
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
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-rose-500 to-orange-400">
                <Brain className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="font-semibold text-foreground text-sm">
                {view === 'dashboard' && 'Dashboard'}
                {view === 'new-interview' && 'New Interview'}
                {view === 'results' && 'Results'}
                {view === 'session-detail' && 'Session Detail'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <ThemeToggle className="h-8 w-8" />
            <Avatar className="h-7 w-7">
              <AvatarFallback className="bg-gradient-to-br from-rose-500 to-orange-500 text-white text-[10px] font-bold">
                {user ? getInitials(user.name) : '?'}
              </AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Mobile bottom nav — Glassmorphism */}
        <nav className="md:hidden flex items-center justify-around py-2 glass shrink-0 z-10">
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
            className={`flex flex-col items-center gap-0.5 px-4 py-1 text-xs transition-colors ${
              view === 'dashboard'
                ? 'text-rose-500 font-medium'
                : 'text-slate-500'
            }`}
          >
            <LayoutDashboard className="h-5 w-5" />
            Dashboard
          </button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              useAppStore.getState().resetInterview();
              setView('new-interview');
            }}
            className={`flex flex-col items-center gap-0.5 px-4 py-1 text-xs transition-colors ${
              view === 'new-interview'
                ? 'text-rose-500 font-medium'
                : 'text-slate-500'
            }`}
          >
            <div className="flex h-8 w-8 -mt-4 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-orange-400 text-white shadow-lg shadow-rose-500/30">
              <PlusCircle className="h-5 w-5" />
            </div>
            New
          </motion.button>
          <button
            onClick={() => {
              logout();
            }}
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