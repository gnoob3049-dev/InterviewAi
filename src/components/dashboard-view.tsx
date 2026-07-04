'use client';

import { useEffect, useState, useMemo } from 'react';
import { format, differenceInCalendarDays, isToday, isYesterday, subDays } from 'date-fns';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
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
  Filter,
  TrendingUp,
  Sparkles,
  X,
  Flame,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { OnboardingModal } from '@/components/onboarding-modal';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAppStore, type SessionSummary } from '@/store/app-store';

function getScoreColor(score: number | null): string {
  if (score === null) return 'bg-muted text-muted-foreground border-muted';
  if (score >= 8)
    return 'bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-900/40 dark:text-teal-300 dark:border-teal-800';
  if (score >= 5)
    return 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/40 dark:text-amber-300 dark:border-amber-800';
  return 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-900/40 dark:text-rose-300 dark:border-rose-800';
}

function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

function StatsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className={`rounded-2xl border bg-card p-4 ${i === 1 ? 'lg:col-span-2' : ''}`}
        >
          <div className="flex items-center justify-between pb-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-9 w-9 rounded-full" />
          </div>
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-3 w-20 mt-2" />
        </div>
      ))}
    </div>
  );
}

function TableSkeleton() {
  return (
    <Card className="rounded-2xl">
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
    <Card className="border-dashed border-2 rounded-2xl">
      <CardContent className="flex flex-col items-center justify-center py-16 px-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="rounded-2xl bg-gradient-to-br from-rose-50 to-orange-50 dark:from-rose-950/30 dark:to-orange-950/30 p-6 mb-6 border border-rose-100 dark:border-rose-900/50"
        >
          <Sparkles className="h-12 w-12 text-rose-500" />
        </motion.div>
        <h3 className="text-xl font-semibold mb-2">No Interview Sessions Yet</h3>
        <p className="text-muted-foreground text-center max-w-md mb-8 leading-relaxed">
          Start your first AI-powered mock interview to practice and improve your skills.
          Get personalized questions based on real job descriptions.
        </p>
        <Button
          size="lg"
          onClick={() => useAppStore.getState().setView('new-interview')}
          className="gap-2 bg-gradient-to-r from-rose-500 to-orange-400 text-white hover:from-rose-400 hover:to-orange-300 shadow-lg shadow-rose-500/25"
        >
          <Plus className="h-5 w-5" />
          Start Your First Interview
        </Button>
      </CardContent>
    </Card>
  );
}

// Custom tooltip for the chart
function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-popover border border-border rounded-lg shadow-lg px-3 py-2 text-sm">
        <p className="text-muted-foreground text-xs mb-1">{label}</p>
        <p className="font-semibold">
          <span className="text-rose-500">{payload[0].value.toFixed(1)}</span>
          <span className="text-muted-foreground"> / 10</span>
        </p>
      </div>
    );
  }
  return null;
}

export default function DashboardView() {
  const { token, setView, setDetailSessionId, hasSeenOnboarding, setHasSeenOnboarding, resetInterview } = useAppStore();
  const [sessions, setSessions] = useState<SessionSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('newest');
  const [showOnboarding, setShowOnboarding] = useState(false);

  // Show onboarding for first-time users
  useEffect(() => {
    if (!hasSeenOnboarding && sessions.length === 0 && !isLoading) {
      setShowOnboarding(true);
    }
  }, [hasSeenOnboarding, sessions.length, isLoading]);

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

  // Filtered and sorted sessions
  const filteredSessions = useMemo(() => {
    let result = [...sessions];
    if (difficultyFilter !== 'all') {
      result = result.filter((s) => s.difficulty === difficultyFilter);
    }
    if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (sortBy === 'oldest') {
      result.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    } else if (sortBy === 'score-high') {
      result.sort((a, b) => (b.averageScore ?? 0) - (a.averageScore ?? 0));
    } else if (sortBy === 'score-low') {
      result.sort((a, b) => (a.averageScore ?? 0) - (b.averageScore ?? 0));
    }
    return result;
  }, [sessions, difficultyFilter, sortBy]);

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

  // Score trend data
  const scoreTrendData = useMemo(() => {
    const completed = sessions
      .filter((s) => s.averageScore !== null)
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    return completed.map((s, i) => ({
      name: `Session ${i + 1}`,
      date: format(new Date(s.createdAt), 'MMM d'),
      score: s.averageScore!,
      difficulty: s.difficulty,
    }));
  }, [sessions]);

  // Score change indicator
  const scoreChange = useMemo(() => {
    if (scoreTrendData.length < 2) return null;
    const last = scoreTrendData[scoreTrendData.length - 1].score;
    const prev = scoreTrendData[scoreTrendData.length - 2].score;
    const diff = last - prev;
    return diff;
  }, [scoreTrendData]);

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

  const clearFilters = () => {
    setDifficultyFilter('all');
    setSortBy('newest');
  };

  const hasActiveFilters = difficultyFilter !== 'all' || sortBy !== 'newest';

  // Calculate practice streak
  const streak = useMemo(() => {
    const completedSessions = sessions
      .filter((s) => s.status === 'completed')
      .map((s) => new Date(s.createdAt).toDateString())
      .filter((v, i, a) => a.indexOf(v) === i) // unique days
      .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

    if (completedSessions.length === 0) return 0;

    let count = 0;
    const today = new Date();

    // Check if today or yesterday has a session
    const mostRecent = new Date(completedSessions[0]);
    const dayDiff = differenceInCalendarDays(today, mostRecent);

    if (dayDiff > 1) return 0; // Streak broken

    count = 1;
    for (let i = 1; i < completedSessions.length; i++) {
      const prev = new Date(completedSessions[i - 1]);
      const curr = new Date(completedSessions[i]);
      if (differenceInCalendarDays(prev, curr) === 1) {
        count++;
      } else {
        break;
      }
    }

    return count;
  }, [sessions]);

  const handleStartFromOnboarding = () => {
    setHasSeenOnboarding();
    setShowOnboarding(false);
    resetInterview();
    setView('new-interview');
  };

  const handleCloseOnboarding = () => {
    setHasSeenOnboarding();
    setShowOnboarding(false);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <Skeleton className="h-8 w-48 mb-2" />
            <Skeleton className="h-4 w-64" />
          </div>
          <Skeleton className="h-11 w-48 rounded-xl" />
        </div>
        <StatsSkeleton />
        <TableSkeleton />
      </div>
    );
  }

  return (
    <>
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Dashboard
            </h1>
            {streak > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-3 py-1 text-xs font-bold text-white shadow-lg shadow-orange-500/25"
              >
                <Flame className="h-3.5 w-3.5" />
                {streak} day streak!
              </motion.div>
            )}
          </div>
          <p className="text-muted-foreground mt-1">
            Track your interview progress and performance
          </p>
        </div>
        <Button
          size="lg"
          onClick={() => setView('new-interview')}
          className="gap-2 self-start bg-gradient-to-r from-rose-500 to-orange-400 text-white hover:from-rose-400 hover:to-orange-300 shadow-lg shadow-rose-500/25 rounded-xl"
        >
          <Plus className="h-5 w-5" />
          Start New Interview
        </Button>
      </motion.div>

      {/* Error State */}
      {error && (
        <Card className="border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/30 rounded-2xl">
          <CardContent className="pt-6">
            <p className="text-red-700 dark:text-red-300">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Stats Cards — Bento Grid */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {/* Total Sessions — spans 2 cols on lg for bento feel */}
        <Card className="lg:col-span-2 rounded-2xl border-l-4 border-l-rose-400 overflow-hidden hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription className="text-sm font-medium text-muted-foreground">
              Total Sessions
            </CardDescription>
            <div className="h-9 w-9 rounded-full bg-rose-50 dark:bg-rose-950/50 flex items-center justify-center">
              <FileText className="h-4.5 w-4.5 text-rose-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight">{totalInterviews}</div>
            <p className="text-xs text-muted-foreground mt-1">sessions completed</p>
          </CardContent>
        </Card>

        {/* Average Score */}
        <Card className="rounded-2xl border-l-4 border-l-teal-400 overflow-hidden hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription className="text-sm font-medium text-muted-foreground">
              Average Score
            </CardDescription>
            <div className="h-9 w-9 rounded-full bg-teal-50 dark:bg-teal-950/50 flex items-center justify-center">
              <BarChart3 className="h-4.5 w-4.5 text-teal-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-bold tracking-tight">{averageScore}</span>
              <span className="text-sm text-muted-foreground">/ 10</span>
              {scoreChange !== null && scoreChange !== 0 && (
                <span className={`text-xs font-medium ml-2 flex items-center gap-0.5 ${scoreChange > 0 ? 'text-teal-600' : 'text-rose-500'}`}>
                  <TrendingUp className={`h-3.5 w-3.5 ${scoreChange < 0 ? 'rotate-180' : ''}`} />
                  {scoreChange > 0 ? '+' : ''}{scoreChange.toFixed(1)}
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-1">across all sessions</p>
          </CardContent>
        </Card>

        {/* Best Score */}
        <Card className="rounded-2xl border-l-4 border-l-amber-400 overflow-hidden hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription className="text-sm font-medium text-muted-foreground">
              Best Score
            </CardDescription>
            <div className="h-9 w-9 rounded-full bg-amber-50 dark:bg-amber-950/50 flex items-center justify-center">
              <Trophy className="h-4.5 w-4.5 text-amber-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-bold tracking-tight">{bestScore}</span>
              <span className="text-sm text-muted-foreground">/ 10</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">personal best</p>
          </CardContent>
        </Card>

        {/* Practice Streak */}
        <Card className={`rounded-2xl border-l-4 overflow-hidden hover:shadow-md transition-shadow ${streak > 0 ? 'border-l-orange-400' : 'border-l-muted-foreground/30'}`}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription className="text-sm font-medium text-muted-foreground">
              Practice Streak
            </CardDescription>
            <div className={`h-9 w-9 rounded-full flex items-center justify-center ${streak > 0 ? 'bg-orange-50 dark:bg-orange-950/50' : 'bg-muted'}`}>
              <Flame className={`h-4.5 w-4.5 ${streak > 0 ? 'text-orange-500' : 'text-muted-foreground'}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-bold tracking-tight">{streak}</span>
              <span className="text-sm text-muted-foreground">days</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {streak > 0 ? '🔥 keep it going!' : 'Start practicing today'}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Score Trend Chart */}
      {scoreTrendData.length >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Card className="rounded-2xl">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <TrendingUp className="h-5 w-5 text-rose-500" />
                Score Progression
              </CardTitle>
              <CardDescription>
                Track your improvement over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="w-full h-[220px] sm:h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={scoreTrendData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                    <defs>
                      <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#F43F5E" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                      axisLine={{ stroke: 'hsl(var(--border))' }}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, 10]}
                      tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                      axisLine={{ stroke: 'hsl(var(--border))' }}
                      tickLine={false}
                      tickCount={6}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="score"
                      stroke="#F43F5E"
                      strokeWidth={2.5}
                      fill="url(#scoreGradient)"
                      dot={{ r: 4, fill: '#F43F5E', strokeWidth: 2, stroke: '#fff' }}
                      activeDot={{ r: 6, fill: '#F43F5E', strokeWidth: 2, stroke: '#fff' }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Sessions Table */}
      {sessions.length === 0 && !error ? (
        <EmptyState />
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <Card className="rounded-2xl">
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <CardTitle className="text-lg">Past Interview Sessions</CardTitle>
                  <CardDescription>
                    Click any session to view detailed results
                  </CardDescription>
                </div>
                {/* Filters */}
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5 text-sm text-rose-400">
                    <Filter className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Filter:</span>
                  </div>
                  <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
                    <SelectTrigger className="w-[120px] h-8 text-xs">
                      <SelectValue placeholder="Difficulty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Levels</SelectItem>
                      <SelectItem value="Junior">Junior</SelectItem>
                      <SelectItem value="Mid">Mid-Level</SelectItem>
                      <SelectItem value="Senior">Senior</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[130px] h-8 text-xs">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">Newest First</SelectItem>
                      <SelectItem value="oldest">Oldest First</SelectItem>
                      <SelectItem value="score-high">Score: High→Low</SelectItem>
                      <SelectItem value="score-low">Score: Low→High</SelectItem>
                    </SelectContent>
                  </Select>
                  {hasActiveFilters && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={clearFilters}
                      className="h-8 gap-1 text-xs text-rose-500 hover:text-rose-600"
                    >
                      <X className="h-3 w-3" />
                      Clear
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Showing X of Y indicator */}
              {hasActiveFilters && (
                <div className="mb-3 text-xs text-muted-foreground">
                  Showing {filteredSessions.length} of {sessions.length} sessions
                </div>
              )}

              {filteredSessions.length === 0 ? (
                <div className="py-12 text-center">
                  <Filter className="h-8 w-8 text-muted-foreground/50 mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground">No sessions match your filters</p>
                  <Button variant="ghost" size="sm" onClick={clearFilters} className="mt-2 text-xs">
                    Clear all filters
                  </Button>
                </div>
              ) : (
                <>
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
                          {filteredSessions.map((session) => (
                            <tr
                              key={session.id}
                              className="border-b last:border-0 hover:bg-rose-50/50 dark:hover:bg-rose-950/20 transition-colors cursor-pointer group"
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
                                <div className="flex items-center justify-end gap-1 opacity-70 group-hover:opacity-100 transition-opacity">
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-muted-foreground hover:text-rose-500 hover:bg-rose-50"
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
                    {filteredSessions.map((session) => (
                      <div
                        key={session.id}
                        className="border rounded-lg p-4 hover:bg-rose-50/50 dark:hover:bg-rose-950/20 transition-colors cursor-pointer active:bg-rose-50 dark:active:bg-rose-950/30"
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
                              className="p-1.5 rounded-md text-muted-foreground hover:text-rose-500 hover:bg-rose-50 transition-colors"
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
                </>
              )}
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>

      {/* Onboarding Modal */}
      <OnboardingModal
        open={showOnboarding}
        onClose={handleCloseOnboarding}
        onStartInterview={handleStartFromOnboarding}
      />
    </>
  );
}