'use client';

import { useEffect } from 'react';
import { useAppStore } from '@/store/app-store';
import LandingView from '@/components/landing-view';
import AuthView from '@/components/auth-view';
import { AppLayout } from '@/components/app-layout';
import DashboardView from '@/components/dashboard-view';
import InterviewView from '@/components/interview-view';
import ResultsView from '@/components/results-view';
import SessionDetailView from '@/components/session-detail-view';

export default function Home() {
  const { view, token, user, setView } = useAppStore();

  // If user has a token, redirect to dashboard on load
  useEffect(() => {
    if (token && user && (view === 'landing' || view === 'login' || view === 'register')) {
      setView('dashboard');
    }
  }, [token, user, view, setView]);

  // Public views (no sidebar)
  if (view === 'landing') {
    return <LandingView />;
  }

  if (view === 'login' || view === 'register') {
    return <AuthView />;
  }

  // Protected views (with sidebar)
  if (!token || !user) {
    return <LandingView />;
  }

  return (
    <AppLayout>
      {view === 'dashboard' && <DashboardView />}
      {view === 'new-interview' && <InterviewView />}
      {view === 'results' && <ResultsView />}
      {view === 'session-detail' && <SessionDetailView />}
    </AppLayout>
  );
}