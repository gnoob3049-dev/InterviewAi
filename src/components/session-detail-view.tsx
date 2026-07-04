'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  Award,
  Clock,
  FileText,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  CheckCircle,
  Star,
  Download,
  Copy,
  Check,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { useAppStore, type AnswerResult } from '@/store/app-store';

interface SessionDetail {
  id: string;
  jobDescription: string;
  difficulty: string;
  averageScore: number | null;
  status: string;
  createdAt: string;
  answers: AnswerResult[];
}

function getScoreColor(score: number): string {
  if (score >= 8) return 'text-teal-600 bg-teal-100 border-teal-300 dark:bg-teal-900/40 dark:text-teal-300 dark:border-teal-800';
  if (score >= 5) return 'text-amber-600 bg-amber-100 border-amber-300 dark:bg-amber-900/40 dark:text-amber-300 dark:border-amber-800';
  return 'text-rose-600 bg-rose-100 border-rose-300 dark:bg-rose-900/40 dark:text-rose-300 dark:border-rose-800';
}

function getDifficultyBadgeClass(difficulty: string): string {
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
}

function formatDate(dateStr: string): string {
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return dateStr;
  }
}

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
};

export default function SessionDetailView() {
  const { detailSessionId, token, setView, setDetailSessionId } = useAppStore();
  const [session, setSession] = useState<SessionDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [jobDescExpanded, setJobDescExpanded] = useState(false);
  const [expandedQuestions, setExpandedQuestions] = useState<Set<number>>(new Set());
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!detailSessionId || !token) return;

    async function fetchSession() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`/api/interview/sessions/${detailSessionId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Failed to load session details');
        const data = await res.json();
        setSession(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong');
      } finally {
        setLoading(false);
      }
    }

    fetchSession();
  }, [detailSessionId, token]);

  const handleBack = () => {
    setDetailSessionId(null);
    setView('dashboard');
  };

  const toggleQuestion = (index: number) => {
    setExpandedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const handleCopySummary = async () => {
    if (!session) return;
    const answers = session.answers || [];
    const lines: string[] = [
      `InterviewAI Session Review`,
      `Date: ${formatDate(session.createdAt)}`,
      `Difficulty: ${session.difficulty}`,
      `Score: ${session.averageScore?.toFixed(1) ?? 'N/A'} / 10`,
      '',
    ];

    answers.forEach((a, i) => {
      lines.push(`Q${i + 1}: ${a.question}`);
      lines.push(`  Score: ${a.score}/10`);
      lines.push(`  Feedback: ${a.feedback}`);
      lines.push('');
    });

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      toast.success('Summary copied!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-start justify-center pt-12 px-4">
        <div className="w-full max-w-3xl space-y-6">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-20 w-full rounded-xl" />
          <Skeleton className="h-32 w-full rounded-xl" />
          <Skeleton className="h-48 w-full rounded-xl" />
          <Skeleton className="h-48 w-full rounded-xl" />
        </div>
      </div>
    );
  }

  if (error || !session) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <Card className="w-full max-w-md text-center">
          <CardContent className="pt-6 space-y-4">
            <AlertCircle className="h-12 w-12 text-amber-500 mx-auto" />
            <p className="text-muted-foreground">{error || 'No session data found.'}</p>
            <Button onClick={handleBack} variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isCompleted = session.status === 'completed';
  const answers = session.answers || [];
  const truncatedJobDesc =
    session.jobDescription.length > 200
      ? session.jobDescription.slice(0, 200) + '...'
      : session.jobDescription;
  const shouldTruncate = session.jobDescription.length > 200;

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-3xl mx-auto px-4 py-8 sm:py-12 space-y-6">
        {/* Back Button */}
        <motion.div initial="hidden" animate="visible" custom={0} variants={fadeInUp}>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleBack}
            className="text-muted-foreground hover:text-foreground -ml-2"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </motion.div>

        {/* Session Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          custom={1}
          variants={fadeInUp}
        >
          <Card className="overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-rose-400 to-orange-400" />
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <CardTitle className="text-xl sm:text-2xl">Session Review</CardTitle>
                  <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground flex-wrap">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4" />
                      {formatDate(session.createdAt)}
                    </span>
                    {isCompleted && session.averageScore !== null && (
                      <span className="flex items-center gap-1.5 font-medium">
                        <Award className={`h-4 w-4 ${session.averageScore >= 8 ? 'text-teal-500' : session.averageScore >= 5 ? 'text-amber-500' : 'text-rose-500'}`} />
                        <span className={session.averageScore >= 8 ? 'text-teal-600' : session.averageScore >= 5 ? 'text-amber-600' : 'text-rose-600'}>
                          {Math.round(session.averageScore * 10) / 10}/10
                        </span>
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="outline" className={getDifficultyBadgeClass(session.difficulty)}>
                    {session.difficulty}
                  </Badge>
                  <Badge
                    variant={isCompleted ? 'default' : 'outline'}
                    className={
                      isCompleted
                        ? 'bg-teal-100 text-teal-700 border-teal-200 dark:bg-teal-900/40 dark:text-teal-300 dark:border-teal-800'
                        : 'text-amber-600 border-amber-200 bg-amber-50'
                    }
                  >
                    {isCompleted ? (
                      <>
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Completed
                      </>
                    ) : (
                      <>
                        <Clock className="h-3 w-3 mr-1" />
                        In Progress
                      </>
                    )}
                  </Badge>
                </div>
              </div>
            </CardHeader>
          </Card>
        </motion.div>

        {/* Job Description */}
        <motion.div
          initial="hidden"
          animate="visible"
          custom={2}
          variants={fadeInUp}
        >
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <FileText className="h-5 w-5 text-primary" />
                Job Description
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {jobDescExpanded
                  ? session.jobDescription
                  : truncatedJobDesc}
              </p>
              {shouldTruncate && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setJobDescExpanded(!jobDescExpanded)}
                  className="mt-2 text-primary hover:text-primary/80 p-0 h-auto text-xs"
                >
                  {jobDescExpanded ? (
                    <>
                      Show Less <ChevronUp className="ml-1 h-3.5 w-3.5" />
                    </>
                  ) : (
                    <>
                      Read More <ChevronDown className="ml-1 h-3.5 w-3.5" />
                    </>
                  )}
                </Button>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Completed Content */}
        {isCompleted && answers.length > 0 && (
          <>
            {/* Quick Stats */}
            <motion.div
              initial="hidden"
              animate="visible"
              custom={2.5}
              variants={fadeInUp}
              className="grid grid-cols-3 gap-3"
            >
              <Card className="text-center py-4">
                <p className="text-2xl font-bold text-teal-600">{answers.filter(a => a.score >= 8).length}</p>
                <p className="text-xs text-muted-foreground mt-1">Strong</p>
              </Card>
              <Card className="text-center py-4">
                <p className="text-2xl font-bold text-amber-600">{answers.filter(a => a.score >= 5 && a.score < 8).length}</p>
                <p className="text-xs text-muted-foreground mt-1">Average</p>
              </Card>
              <Card className="text-center py-4">
                <p className="text-2xl font-bold text-rose-600">{answers.filter(a => a.score < 5).length}</p>
                <p className="text-xs text-muted-foreground mt-1">Weak</p>
              </Card>
            </motion.div>

            <Separator />

            {/* Copy summary button */}
            <motion.div
              initial="hidden"
              animate="visible"
              custom={3}
              variants={fadeInUp}
              className="flex items-center justify-between"
            >
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Questions & Answers ({answers.length})
              </h2>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopySummary}
                className="gap-1.5 text-xs"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-teal-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Summary
                  </>
                )}
              </Button>
            </motion.div>

            {answers.map((answer, index) => {
              const isExpanded = expandedQuestions.has(index);
              const scoreBarWidth = (answer.score / 10) * 100;
              const scoreBarColor = answer.score >= 8 ? 'bg-teal-500' : answer.score >= 5 ? 'bg-amber-500' : 'bg-rose-500';
              return (
                <motion.div
                  key={index}
                  initial="hidden"
                  animate="visible"
                  custom={Math.min(index + 4, 12)}
                  variants={fadeInUp}
                >
                  <Card className="overflow-hidden transition-shadow hover:shadow-md">
                    {/* Question Header */}
                    <button
                      onClick={() => toggleQuestion(index)}
                      className="w-full text-left cursor-pointer"
                    >
                      <CardHeader className="pb-4 hover:bg-muted/30 transition-colors">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3 flex-1 min-w-0">
                            <span className="shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-rose-500 to-orange-400 text-white text-xs font-bold flex items-center justify-center mt-0.5">
                              {index + 1}
                            </span>
                            <p className="text-sm font-medium leading-snug">
                              {answer.question}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <Badge
                              className={`${getScoreColor(answer.score)} text-xs border`}
                            >
                              {answer.score}/10
                            </Badge>
                            {isExpanded ? (
                              <ChevronUp className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <ChevronDown className="h-4 w-4 text-muted-foreground" />
                            )}
                          </div>
                        </div>
                        {/* Score bar preview when collapsed */}
                        {!isExpanded && (
                          <div className="mt-3 ml-10">
                            <div className="h-1.5 w-full max-w-[200px] rounded-full bg-muted overflow-hidden">
                              <div className={`h-full rounded-full ${scoreBarColor} transition-all duration-500`} style={{ width: `${scoreBarWidth}%` }} />
                            </div>
                          </div>
                        )}
                      </CardHeader>
                    </button>

                    {/* Expanded Content */}
                    {isExpanded && (
                      <CardContent className="pt-0 space-y-4">
                        <Separator />

                        {/* User Answer */}
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
                            Your Answer
                          </p>
                          <div className="bg-muted/50 rounded-lg p-3 text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap max-h-48 overflow-y-auto">
                            {answer.userAnswer || 'No answer provided.'}
                          </div>
                        </div>

                        {/* Score */}
                        <div className="flex items-center gap-3">
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            Score
                          </p>
                          <Badge className={`${getScoreColor(answer.score)} border`}>
                            {answer.score}/10
                          </Badge>
                          <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${scoreBarWidth}%` }}
                              transition={{ duration: 0.6, ease: 'easeOut' }}
                              className={`h-full rounded-full ${scoreBarColor}`}
                            />
                          </div>
                        </div>

                        {/* Feedback */}
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
                            <Star className="h-3.5 w-3.5 text-amber-500" />
                            AI Feedback
                          </p>
                          <p className="text-sm text-foreground leading-relaxed">
                            {answer.feedback}
                          </p>
                        </div>

                        {/* Sample Answer */}
                        <div className="rounded-lg border border-teal-200 bg-teal-50/80 dark:bg-teal-950/30 dark:border-teal-800 p-4">
                          <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
                            <CheckCircle className="h-3.5 w-3.5" />
                            Sample Answer
                          </p>
                          <p className="text-sm text-teal-800/80 dark:text-teal-300/80 leading-relaxed whitespace-pre-wrap">
                            {answer.sampleAnswer}
                          </p>
                        </div>
                      </CardContent>
                    )}
                  </Card>
                </motion.div>
              );
            })}
          </>
        )}

        {/* In-Progress Message */}
        {!isCompleted && (
          <motion.div
            initial="hidden"
            animate="visible"
            custom={3}
            variants={fadeInUp}
          >
            <Card className="border-amber-200 bg-amber-50/50 dark:bg-amber-950/20 dark:border-amber-800">
              <CardContent className="pt-6 flex flex-col items-center text-center gap-3 py-10">
                <div className="rounded-2xl bg-amber-100 dark:bg-amber-900/50 p-4 mb-2">
                  <Clock className="h-10 w-10 text-amber-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-amber-800 dark:text-amber-300">
                    Session In Progress
                  </h3>
                  <p className="text-sm text-amber-700/70 dark:text-amber-400/70 mt-1 max-w-md">
                    This session was not completed. You can start a new interview to practice
                    more questions and get detailed feedback.
                  </p>
                </div>
                <Button
                  onClick={() => {
                    setDetailSessionId(null);
                    setView('new-interview');
                  }}
                  className="mt-2 bg-gradient-to-r from-rose-500 to-orange-400 hover:from-rose-400 hover:to-orange-300 shadow-lg shadow-rose-500/20"
                >
                  Start New Interview
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        <Separator />

        {/* Bottom Action */}
        <motion.div
          initial="hidden"
          animate="visible"
          custom={12}
          variants={fadeInUp}
          className="flex justify-center pb-8"
        >
          <Button variant="outline" size="lg" onClick={handleBack} className="hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 dark:hover:bg-rose-950/20 dark:hover:text-rose-400 dark:hover:border-rose-800">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </motion.div>
      </main>
    </div>
  );
}