'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import {
  Trophy,
  Target,
  TrendingUp,
  ArrowLeft,
  Play,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Star,
  BarChart3,
  Copy,
  Check,
  Download,
  FileText,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { useAppStore, type AnswerResult } from '@/store/app-store';

interface SessionData {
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

function getScoreRingColor(score: number): string {
  if (score >= 8) return 'ring-teal-500 bg-teal-50 dark:bg-teal-950/30';
  if (score >= 5) return 'ring-amber-500 bg-amber-50 dark:bg-amber-950/30';
  return 'ring-rose-500 bg-rose-50 dark:bg-rose-950/30';
}

function getScoreTextColor(score: number): string {
  if (score >= 8) return 'text-teal-600 dark:text-teal-400';
  if (score >= 5) return 'text-amber-600 dark:text-amber-400';
  return 'text-rose-600 dark:text-rose-400';
}

function getScoreLabel(score: number): string {
  if (score >= 9) return 'Outstanding';
  if (score >= 8) return 'Excellent';
  if (score >= 7) return 'Good';
  if (score >= 5) return 'Average';
  if (score >= 3) return 'Below Average';
  return 'Needs Work';
}

function getScoreBadgeStyle(score: number): string {
  if (score >= 8) return 'bg-teal-500';
  if (score >= 5) return 'bg-amber-500';
  return 'bg-rose-500';
}

function getScoreDotColor(score: number): string {
  if (score >= 8) return '#14B8A6';
  if (score >= 5) return '#F59E0B';
  return '#F43F5E';
}

function deriveTopics(questions: string[]): string[] {
  const topicKeywords: Record<string, string[]> = {
    'System Design': ['system design', 'architecture', 'scalable', 'microservice', 'database design', 'distributed'],
    'Data Structures': ['array', 'linked list', 'tree', 'graph', 'hash', 'stack', 'queue', 'heap', 'trie'],
    'Algorithms': ['sort', 'search', 'dynamic programming', 'greedy', 'recursion', 'optimization', 'big o', 'complexity'],
    'Behavioral': ['tell me about', 'describe a time', 'how did you', 'conflict', 'team', 'leadership', 'experience'],
    'Object-Oriented Design': ['object oriented', 'class', 'design pattern', 'SOLID', 'inheritance', 'polymorphism', 'encapsulation'],
    'APIs & Networking': ['API', 'REST', 'HTTP', 'endpoint', 'webhook', 'authentication', 'network', 'TCP', 'protocol'],
    'Databases': ['SQL', 'NoSQL', 'query', 'index', 'normalization', 'relational', 'join', 'transaction'],
    'Testing': ['test', 'unit test', 'integration', 'TDD', 'debug', 'monitoring'],
    'DevOps & Cloud': ['deploy', 'CI/CD', 'Docker', 'Kubernetes', 'cloud', 'AWS', 'infrastructure', 'container'],
    'JavaScript/TypeScript': ['JavaScript', 'TypeScript', 'closure', 'async', 'promise', 'event loop', 'react', 'node'],
    'Problem Solving': ['solve', 'approach', 'challenge', 'problem', 'solution'],
    'Project Management': ['manage', 'agile', 'scrum', 'timeline', 'stakeholder', 'priority'],
  };

  const topicScores: Record<string, number> = {};

  for (const q of questions) {
    const lowerQ = q.toLowerCase();
    for (const [topic, keywords] of Object.entries(topicKeywords)) {
      if (keywords.some((kw) => lowerQ.includes(kw))) {
        topicScores[topic] = (topicScores[topic] || 0) + 1;
      }
    }
  }

  return Object.entries(topicScores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([topic]) => topic);
}

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
};

export default function ResultsView() {
  const { resultsSessionId, token, setView, resetInterview, setResultsSessionId } = useAppStore();
  const [session, setSession] = useState<SessionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!resultsSessionId || !token) return;

    async function fetchSession() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`/api/interview/sessions/${resultsSessionId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Failed to load session results');
        const data = await res.json();
        setSession(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong');
      } finally {
        setLoading(false);
      }
    }

    fetchSession();
  }, [resultsSessionId, token]);

  const handleBackToDashboard = () => {
    setResultsSessionId(null);
    setView('dashboard');
  };

  const handleStartNew = () => {
    resetInterview();
    setResultsSessionId(null);
    setView('new-interview');
  };

  const generateResultsText = useCallback(() => {
    if (!session) return '';
    const answers = session.answers || [];
    const lines: string[] = [
      '═════════════════════════════════════════',
      '  InterviewAI — Mock Interview Results',
      '═════════════════════════════════════════',
      '',
      `Overall Score: ${session.averageScore?.toFixed(1) ?? 'N/A'} / 10  (${getScoreLabel(session.averageScore ?? 0)})`,
      `Difficulty: ${session.difficulty}`,
      `Date: ${new Date(session.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}`,
      '',
      '───────────────────────────────────────',
    ];

    answers.forEach((a, i) => {
      lines.push('');
      lines.push(`Q${i + 1}: ${a.question}`);
      lines.push(`Score: ${a.score}/10`);
      lines.push(`Your Answer: ${a.userAnswer}`);
      lines.push(`Feedback: ${a.feedback}`);
      lines.push(`Sample Answer: ${a.sampleAnswer}`);
    });

    lines.push('');
    lines.push('───────────────────────────────────────');
    lines.push('Generated by InterviewAI');

    return lines.join('\n');
  }, [session]);

  const handleCopyResults = async () => {
    const text = generateResultsText();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success('Results copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        toast.success('Results copied to clipboard!');
        setTimeout(() => setCopied(false), 2000);
      } catch {
        toast.error('Failed to copy. Please try again.');
      }
      document.body.removeChild(textarea);
    }
  };

  const handleDownloadText = () => {
    const text = generateResultsText();
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `interview-results-${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Results downloaded!');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-start justify-center pt-12 px-4">
        <div className="w-full max-w-3xl space-y-6">
          <Skeleton className="h-8 w-64 mx-auto" />
          <div className="flex justify-center">
            <Skeleton className="h-32 w-32 rounded-full" />
          </div>
          <Skeleton className="h-64 w-full rounded-xl" />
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
            <AlertTriangle className="h-12 w-12 text-amber-500 mx-auto" />
            <p className="text-muted-foreground">{error || 'No session data found.'}</p>
            <Button onClick={handleBackToDashboard} variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const answers = session.answers || [];
  const overallScore = session.averageScore ?? 0;
  const roundedScore = Math.round(overallScore * 10) / 10;

  const radarData = answers.map((a, i) => ({
    question: `Q${i + 1}`,
    score: a.score,
    fullMark: 10,
  }));

  // Score line chart data
  const scoreLineData = answers.map((a, i) => ({
    name: `Q${i + 1}`,
    score: a.score,
  }));

  const strengths = answers.filter((a) => a.score >= 8);
  const improvements = answers.filter((a) => a.score < 5);
  const weakQuestions = answers.filter((a) => a.score < 5);
  const recommendedTopics = deriveTopics(weakQuestions.map((a) => a.question));

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-4xl mx-auto px-4 py-8 sm:py-12 space-y-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          custom={0}
          variants={fadeInUp}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-orange-400 text-white px-4 py-1.5 text-sm font-medium">
            <Trophy className="h-4 w-4" />
            Interview Complete!
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Performance Report
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base">
            {session.difficulty} level · {answers.length} questions answered · {new Date(session.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </motion.div>

        {/* Overall Score */}
        <motion.div
          initial="hidden"
          animate="visible"
          custom={1}
          variants={fadeInUp}
          className="flex justify-center"
        >
          <div className="flex flex-col items-center gap-3">
            <div
              className={`w-32 h-32 sm:w-40 sm:h-40 rounded-full ring-4 ${getScoreRingColor(roundedScore)} flex items-center justify-center shadow-lg`}
            >
              <div className="text-center">
                <span className={`text-4xl sm:text-5xl font-bold ${getScoreTextColor(roundedScore)}`}>
                  {roundedScore}
                </span>
                <span className="text-muted-foreground text-sm block mt-0.5">/ 10</span>
              </div>
            </div>
            <Badge className={`${getScoreColor(roundedScore)} text-sm px-4 py-1.5 border font-medium`}>
              <Trophy className="h-3.5 w-3.5 mr-1.5" />
              {getScoreLabel(roundedScore)}
            </Badge>
          </div>
        </motion.div>

        {/* Export Actions */}
        <motion.div
          initial="hidden"
          animate="visible"
          custom={1.5}
          variants={fadeInUp}
          className="flex justify-center gap-2"
        >
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyResults}
            className="gap-2 text-xs hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 dark:hover:bg-rose-950/20 dark:hover:text-rose-400 dark:hover:border-rose-800"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-teal-600" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Summary
              </>
            )}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleDownloadText}
            className="gap-2 text-xs hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 dark:hover:bg-rose-950/20 dark:hover:text-rose-400 dark:hover:border-rose-800"
          >
            <Download className="h-3.5 w-3.5" />
            Download .txt
          </Button>
        </motion.div>

        <Separator />

        {/* Score Trend Line Chart */}
        {answers.length > 1 && (
          <motion.div
            initial="hidden"
            animate="visible"
            custom={2}
            variants={fadeInUp}
          >
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <TrendingUp className="h-5 w-5 text-rose-500" />
                  Score Per Question
                </CardTitle>
                <CardDescription>See how your answers scored across all questions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="w-full h-[180px] sm:h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={scoreLineData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                      <defs>
                        <linearGradient id="resultGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#F43F5E" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
                      <XAxis
                        dataKey="name"
                        tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                        axisLine={{ stroke: 'hsl(var(--border))' }}
                        tickLine={false}
                      />
                      <YAxis
                        domain={[0, 10]}
                        tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                        axisLine={{ stroke: 'hsl(var(--border))' }}
                        tickLine={false}
                        tickCount={6}
                      />
                      <Area
                        type="monotone"
                        dataKey="score"
                        stroke="#F43F5E"
                        strokeWidth={2.5}
                        fill="url(#resultGradient)"
                        dot={{ r: 5, fill: '#fff', strokeWidth: 2, stroke: (d: { value: number }) => getScoreDotColor(d.value) }}
                        activeDot={{ r: 6, strokeWidth: 2 }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Radar Chart */}
        {answers.length > 0 && (
          <motion.div
            initial="hidden"
            animate="visible"
            custom={3}
            variants={fadeInUp}
          >
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Performance Overview
                </CardTitle>
                <CardDescription>Spider chart showing your score distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="w-full h-[280px] sm:h-[340px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="70%">
                      <PolarGrid stroke="hsl(var(--border))" />
                      <PolarAngleAxis
                        dataKey="question"
                        tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                      />
                      <PolarRadiusAxis
                        angle={90}
                        domain={[0, 10]}
                        tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
                        tickCount={6}
                      />
                      <Radar
                        name="Score"
                        dataKey="score"
                        stroke="#F43F5E"
                        fill="rgba(244, 63, 94, 0.15)"
                        strokeWidth={2}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Question Breakdown */}
        {answers.length > 0 && (
          <motion.div
            initial="hidden"
            animate="visible"
            custom={4}
            variants={fadeInUp}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Target className="h-5 w-5 text-primary" />
                  Question Breakdown
                </CardTitle>
                <CardDescription>Expand each question to see detailed feedback</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="multiple" className="w-full">
                  {answers.map((answer, index) => (
                    <AccordionItem key={index} value={`question-${index}`}>
                      <AccordionTrigger className="hover:no-underline py-4">
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-orange-400 text-white text-xs font-bold shrink-0">
                            {index + 1}
                          </span>
                          <span className="text-sm text-muted-foreground line-clamp-1 max-w-[180px] sm:max-w-[400px]">
                            {answer.question}
                          </span>
                          <Badge
                            className={`${getScoreColor(answer.score)} text-xs ml-auto shrink-0 border`}
                          >
                            {answer.score}/10
                          </Badge>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-4 pl-2 sm:pl-4">
                          {/* Question Text */}
                          <div>
                            <p className="text-sm font-medium text-foreground leading-relaxed">
                              {answer.question}
                            </p>
                          </div>

                          {/* User Answer (collapsible via sub-accordion) */}
                          <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="user-answer" className="border-b-0">
                              <AccordionTrigger className="py-2 text-sm hover:no-underline">
                                <span className="text-muted-foreground">
                                  Your Answer
                                </span>
                              </AccordionTrigger>
                              <AccordionContent>
                                <p className="text-sm text-muted-foreground bg-muted/50 rounded-lg p-3 leading-relaxed whitespace-pre-wrap">
                                  {answer.userAnswer || 'No answer provided.'}
                                </p>
                              </AccordionContent>
                            </AccordionItem>
                          </Accordion>

                          {/* Score Bar */}
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">Score</span>
                              <Badge className={`${getScoreColor(answer.score)} border`}>
                                {answer.score}/10
                              </Badge>
                            </div>
                            <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(answer.score / 10) * 100}%` }}
                                transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                                className={`h-full rounded-full ${getScoreBadgeStyle(answer.score)}`}
                              />
                            </div>
                          </div>

                          {/* AI Feedback */}
                          <div>
                            <p className="text-sm font-medium mb-1.5 flex items-center gap-1.5">
                              <Star className="h-4 w-4 text-amber-500" />
                              AI Feedback
                            </p>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {answer.feedback}
                            </p>
                          </div>

                          {/* Sample Answer */}
                          <div className="rounded-lg border border-teal-200 bg-teal-50/80 dark:bg-teal-950/30 dark:border-teal-800 p-4">
                            <p className="text-sm font-medium text-teal-700 dark:text-teal-400 mb-2 flex items-center gap-1.5">
                              <CheckCircle2 className="h-4 w-4" />
                              Sample Answer
                            </p>
                            <p className="text-sm text-teal-800/80 dark:text-teal-300/80 leading-relaxed whitespace-pre-wrap">
                              {answer.sampleAnswer}
                            </p>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Strengths & Areas to Improve */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Strengths */}
          <motion.div
            initial="hidden"
            animate="visible"
            custom={5}
            variants={fadeInUp}
          >
            <Card className="border-l-4 border-l-teal-400 bg-teal-50/50 dark:bg-teal-950/10">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg text-teal-700 dark:text-teal-400">
                  <TrendingUp className="h-5 w-5" />
                  Strengths
                  {strengths.length > 0 && (
                    <Badge variant="secondary" className="ml-auto bg-teal-100 text-teal-700 dark:bg-teal-900/50 dark:text-teal-400 text-xs">
                      {strengths.length}
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {strengths.length > 0 ? (
                  <ul className="space-y-3">
                    {strengths.map((a, i) => {
                      const qIndex = answers.indexOf(a);
                      return (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm"
                        >
                          <CheckCircle2 className="h-4 w-4 text-teal-500 mt-0.5 shrink-0" />
                          <span>
                            <span className="font-medium">Q{qIndex + 1}:</span>{' '}
                            <span className="text-muted-foreground line-clamp-2">
                              {a.question}
                            </span>
                            <Badge
                              className={`${getScoreColor(a.score)} text-xs ml-2 border align-middle`}
                            >
                              {a.score}/10
                            </Badge>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Keep practicing to identify your strengths!
                  </p>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Areas to Improve */}
          <motion.div
            initial="hidden"
            animate="visible"
            custom={6}
            variants={fadeInUp}
          >
            <Card className="border-l-4 border-l-amber-400 bg-amber-50/50 dark:bg-amber-950/10">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg text-amber-700 dark:text-amber-400">
                  <AlertTriangle className="h-5 w-5" />
                  Areas to Improve
                  {improvements.length > 0 && (
                    <Badge variant="secondary" className="ml-auto bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-400 text-xs">
                      {improvements.length}
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {improvements.length > 0 ? (
                  <ul className="space-y-3">
                    {improvements.map((a, i) => {
                      const qIndex = answers.indexOf(a);
                      return (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm"
                        >
                          <AlertTriangle className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                          <span>
                            <span className="font-medium">Q{qIndex + 1}:</span>{' '}
                            <span className="text-muted-foreground line-clamp-2">
                              {a.question}
                            </span>
                            <Badge
                              className={`${getScoreColor(a.score)} text-xs ml-2 border align-middle`}
                            >
                              {a.score}/10
                            </Badge>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Great job! No critical areas need immediate attention.
                  </p>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Recommended Topics */}
        {recommendedTopics.length > 0 && (
          <motion.div
            initial="hidden"
            animate="visible"
            custom={7}
            variants={fadeInUp}
          >
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <BookOpen className="h-5 w-5 text-primary" />
                  Recommended Topics to Study
                </CardTitle>
                <CardDescription>
                  Based on your weaker areas, we recommend focusing on these topics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {recommendedTopics.map((topic, i) => (
                    <Badge
                      key={i}
                      variant="secondary"
                      className="text-sm px-3 py-1.5 bg-primary/10 text-primary hover:bg-primary/15 cursor-default transition-colors"
                    >
                      <BookOpen className="h-3.5 w-3.5 mr-1.5" />
                      {topic}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        <Separator />

        {/* Action Buttons */}
        <motion.div
          initial="hidden"
          animate="visible"
          custom={8}
          variants={fadeInUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 pb-8"
        >
          <Button
            variant="outline"
            size="lg"
            onClick={handleBackToDashboard}
            className="w-full sm:w-auto hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 dark:hover:bg-rose-950/20 dark:hover:text-rose-400 dark:hover:border-rose-800"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <Button
            size="lg"
            onClick={handleStartNew}
            className="w-full sm:w-auto bg-gradient-to-r from-rose-500 to-orange-400 hover:from-rose-400 hover:to-orange-300 shadow-lg shadow-rose-500/20"
          >
            <Play className="mr-2 h-4 w-4" />
            Start New Interview
          </Button>
        </motion.div>
      </main>
    </div>
  );
}