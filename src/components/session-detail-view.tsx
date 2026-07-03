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
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
  if (score >= 8) return 'text-emerald-600 bg-emerald-100 border-emerald-300';
  if (score >= 5) return 'text-amber-600 bg-amber-100 border-amber-300';
  return 'text-red-600 bg-red-100 border-red-300';
}

function getDifficultyVariant(
  difficulty: string
): 'default' | 'secondary' | 'destructive' | 'outline' {
  switch (difficulty?.toLowerCase()) {
    case 'easy':
      return 'secondary';
    case 'hard':
      return 'destructive';
    default:
      return 'outline';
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
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <CardTitle className="text-xl sm:text-2xl">Session Review</CardTitle>
                  <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground flex-wrap">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {formatDate(session.createdAt)}
                    </span>
                    {isCompleted && session.averageScore !== null && (
                      <span className="flex items-center gap-1">
                        <Award className="h-4 w-4" />
                        Score: {Math.round(session.averageScore * 10) / 10}/10
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant={getDifficultyVariant(session.difficulty)}>
                    {session.difficulty}
                  </Badge>
                  <Badge
                    variant={isCompleted ? 'default' : 'outline'}
                    className={
                      isCompleted
                        ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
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
            <CardHeader>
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
                  className="mt-2 text-primary hover:text-primary/80 p-0 h-auto"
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
            <Separator />

            <motion.div
              initial="hidden"
              animate="visible"
              custom={3}
              variants={fadeInUp}
              className="space-y-1"
            >
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Questions & Answers ({answers.length})
              </h2>
            </motion.div>

            {answers.map((answer, index) => {
              const isExpanded = expandedQuestions.has(index);
              return (
                <motion.div
                  key={index}
                  initial="hidden"
                  animate="visible"
                  custom={Math.min(index + 4, 12)}
                  variants={fadeInUp}
                >
                  <Card className="overflow-hidden">
                    {/* Question Header */}
                    <button
                      onClick={() => toggleQuestion(index)}
                      className="w-full text-left"
                    >
                      <CardHeader className="pb-4 cursor-pointer hover:bg-muted/30 transition-colors">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3 flex-1 min-w-0">
                            <span className="shrink-0 w-7 h-7 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center mt-0.5">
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

                        {/* Feedback */}
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
                            AI Feedback
                          </p>
                          <p className="text-sm text-foreground leading-relaxed">
                            {answer.feedback}
                          </p>
                        </div>

                        {/* Sample Answer */}
                        <div className="rounded-lg border border-emerald-200 bg-emerald-50/80 dark:bg-emerald-950/30 dark:border-emerald-800 p-4">
                          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide mb-1.5">
                            Sample Answer
                          </p>
                          <p className="text-sm text-emerald-800/80 dark:text-emerald-300/80 leading-relaxed whitespace-pre-wrap">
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
                <Clock className="h-10 w-10 text-amber-500" />
                <div>
                  <h3 className="font-semibold text-lg text-amber-800 dark:text-amber-300">
                    Session In Progress
                  </h3>
                  <p className="text-sm text-amber-700/70 dark:text-amber-400/70 mt-1 max-w-md">
                    This session was not completed. You can start a new interview to practice
                    more questions and get detailed feedback.
                  </p>
                </div>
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
          <Button variant="outline" size="lg" onClick={handleBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </motion.div>
      </main>
    </div>
  );
}