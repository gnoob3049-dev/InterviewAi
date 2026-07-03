'use client';

import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import {
  Plus,
  Calendar,
  Award,
  BarChart3,
  ChevronRight,
  Trophy,
  Clock,
  FileText,
  Trash2,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useAppStore, type SessionSummary } from '@/store/app-store';

function getScoreColor(score: number | null): string {
  if (score === null) return 'bg-muted text-muted-foreground border-muted';
  if (score >= 8) return 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-300 dark:border-emerald-800';
  if (score >= 5) return 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/40 dark:text-amber-300 dark:border-amber-800';
  return 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/40 dark:text-red-300 dark:border-red-800';
}

function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

function StatsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {[1, 2, 3].map((i) => (
        <Card key={i}>
          <CardHeader className="pb-2">
            <Skeleton className="h-4 w-24" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-8 w-16" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function TableSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-64" />
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-4">
              <Skeleton className="h-4 w-24 flex-shrink-0" />
              <Skeleton className="h-4 w-40 flex-1" />
              <Skeleton className="h-5 w-16 flex-shrink-0" />
              <Skeleton className="h-5 w-12 flex-shrink-0" />
              <Skeleton className="h-5 w-20 flex-shrink-0" />
              <Skeleton className="h-8 w-8 flex-shrink-0" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function EmptyState() {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center py-16 px-6">
        <div className="rounded-full bg-primary/10 p-6 mb-6">
          <BarChart3 className="h-12 w-12 text-primary" />
        </div>
        <h3 className="text-xl font-semibold mb-2">No Interview Sessions Yet</h3>
        <p className="text-muted-foreground text-center max-w-md mb-8">
          Start your first AI-powered mock interview to practice and improve your skills.
          Get personalized questions based on real job descriptions.
        </p>
        <Button
          size="lg"
          onClick={() => useAppStore.getState().setView('new-interview')}
          className="gap-2"
        >
          <Plus className="h-5 w-5" />
          Start Your First Interview
        </Button>
      </CardContent>
    </Card>
  );
}

export default function DashboardView() {
  const { token, setView, setDetailSessionId } = useAppStore();
  const [sessions, setSessions] = useState<SessionSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSessions() {
      if (!token) {
        setIsLoading(false);
        return;
      }
      try {
        const res = await fetch('/api/interview/sessions', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Failed to fetch sessions');
        const data = await res.json();
        setSessions(data.sessions ?? []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong');
      } finally {
        setIsLoading(false);
      }
    }
    fetchSessions();
  }, [token]);

  const totalInterviews = sessions.length;
  const scoredSessions = sessions.filter((s) => s.averageScore !== null);
  const averageScore =
    scoredSessions.length > 0
      ? (
          scoredSessions.reduce((sum, s) => sum + (s.averageScore ?? 0), 0) /
          scoredSessions.length
        ).toFixed(1)
      : '--';
  const bestScore =
    scoredSessions.length > 0
      ? Math.max(...scoredSessions.map((s) => s.averageScore ?? 0)).toFixed(1)
      : '--';

  const statusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const formatStatus = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in-progress':
        return 'In Progress';
      default:
        return status;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Junior':
        return 'bg-sky-100 text-sky-700 border-sky-200 dark:bg-sky-900/30 dark:text-sky-300 dark:border-sky-800';
      case 'Mid':
        return 'bg-violet-100 text-violet-700 border-violet-200 dark:bg-violet-900/30 dark:text-violet-300 dark:border-violet-800';
      case 'Senior':
        return 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-800';
      default:
        return '';
    }
  };

  const handleRowClick = (id: string) => {
    setDetailSessionId(id);
    setView('session-detail');
  };

  const handleDelete = async (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const confirmed = window.confirm('Are you sure you want to delete this session? This cannot be undone.');
    if (!confirmed) return;
    try {
      const res = await fetch(`/api/interview/sessions/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to delete');
      setSessions((prev) => prev.filter((s) => s.id !== id));
      toast.success('Session deleted');
    } catch {
      toast.error('Failed to delete session');
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <Skeleton className="h-8 w-48 mb-2" />
            <Skeleton className="h-4 w-64" />
          </div>
          <Skeleton className="h-11 w-48" />
        </div>
        <StatsSkeleton />
        <TableSkeleton />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Track your interview progress and performance
          </p>
        </div>
        <Button
          size="lg"
          onClick={() => setView('new-interview')}
          className="gap-2 self-start"
        >
          <Plus className="h-5 w-5" />
          Start New Interview
        </Button>
      </div>

      {/* Error State */}
      {error && (
        <Card className="border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/30">
          <CardContent className="pt-6">
            <p className="text-red-700 dark:text-red-300">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-l-4 border-l-emerald-500 overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription className="text-sm font-medium text-muted-foreground">
              Total Interviews
            </CardDescription>
            <div className="h-9 w-9 rounded-full bg-emerald-50 flex items-center justify-center">
              <FileText className="h-4.5 w-4.5 text-emerald-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight">{totalInterviews}</div>
            <p className="text-xs text-muted-foreground mt-1">sessions completed</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-violet-500 overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription className="text-sm font-medium text-muted-foreground">
              Average Score
            </CardDescription>
            <div className="h-9 w-9 rounded-full bg-violet-50 flex items-center justify-center">
              <BarChart3 className="h-4.5 w-4.5 text-violet-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold tracking-tight">{averageScore}</span>
              <span className="text-sm text-muted-foreground">/ 10</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">across all sessions</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-500 overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription className="text-sm font-medium text-muted-foreground">
              Best Score
            </CardDescription>
            <div className="h-9 w-9 rounded-full bg-amber-50 flex items-center justify-center">
              <Trophy className="h-4.5 w-4.5 text-amber-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold tracking-tight">{bestScore}</span>
              <span className="text-sm text-muted-foreground">/ 10</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">personal best</p>
          </CardContent>
        </Card>
      </div>

      {/* Sessions Table */}
      {sessions.length === 0 && !error ? (
        <EmptyState />
      ) : (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Past Interview Sessions</CardTitle>
            <CardDescription>
              Click any session to view detailed results
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Desktop Table */}
            <div className="hidden md:block">
              <div className="rounded-lg border overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="text-left p-3 font-medium text-muted-foreground">
                        Date
                      </th>
                      <th className="text-left p-3 font-medium text-muted-foreground">
                        Job Title
                      </th>
                      <th className="text-left p-3 font-medium text-muted-foreground">
                        Difficulty
                      </th>
                      <th className="text-left p-3 font-medium text-muted-foreground">
                        Score
                      </th>
                      <th className="text-left p-3 font-medium text-muted-foreground">
                        Status
                      </th>
                      <th className="text-right p-3 font-medium text-muted-foreground">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {sessions.map((session) => (
                      <tr
                        key={session.id}
                        className="border-b last:border-0 hover:bg-muted/30 transition-colors cursor-pointer"
                        onClick={() => handleRowClick(session.id)}
                      >
                        <td className="p-3 align-middle">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Calendar className="h-4 w-4 flex-shrink-0" />
                            {format(new Date(session.createdAt), 'MMM d, yyyy')}
                          </div>
                        </td>
                        <td className="p-3 align-middle font-medium max-w-[200px]">
                          <span className="block truncate">
                            {truncateText(session.jobDescription, 60)}
                          </span>
                        </td>
                        <td className="p-3 align-middle">
                          <Badge variant="outline" className={getDifficultyColor(session.difficulty)}>{session.difficulty}</Badge>
                        </td>
                        <td className="p-3 align-middle">
                          {session.averageScore !== null ? (
                            <Badge className={getScoreColor(session.averageScore)}>
                              {session.averageScore.toFixed(1)}
                            </Badge>
                          ) : (
                            <span className="text-muted-foreground text-xs">--</span>
                          )}
                        </td>
                        <td className="p-3 align-middle">
                          <Badge
                            variant="outline"
                            className={statusColor(session.status)}
                          >
                            {formatStatus(session.status)}
                          </Badge>
                        </td>
                        <td className="p-3 align-middle text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-muted-foreground hover:text-red-600"
                              onClick={(e) => handleDelete(session.id, e)}
                              title="Delete session"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="gap-1"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRowClick(session.id);
                              }}
                            >
                              View
                              <ChevronRight className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3 max-h-96 overflow-y-auto">
              {sessions.map((session) => (
                <div
                  key={session.id}
                  className="border rounded-lg p-4 hover:bg-muted/30 transition-colors cursor-pointer active:bg-muted/50"
                  onClick={() => handleRowClick(session.id)}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      {format(new Date(session.createdAt), 'MMM d, yyyy')}
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className={`text-xs ${statusColor(session.status)}`}
                      >
                        {formatStatus(session.status)}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-sm font-medium mb-2 line-clamp-2">
                    {truncateText(session.jobDescription, 80)}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={`text-xs ${getDifficultyColor(session.difficulty)}`}>
                        {session.difficulty}
                      </Badge>
                      {session.averageScore !== null ? (
                        <Badge
                          className={`text-xs ${getScoreColor(session.averageScore)}`}
                        >
                          <Award className="h-3 w-3 mr-1" />
                          {session.averageScore.toFixed(1)}
                        </Badge>
                      ) : null}
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => handleDelete(session.id, e)}
                        className="p-1.5 rounded-md text-muted-foreground hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}