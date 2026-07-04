'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { toast } from 'sonner';
import {
  Brain,
  Send,
  ArrowRight,
  ArrowLeft,
  Loader2,
  CheckCircle,
  AlertCircle,
  Sparkles,
  RotateCcw,
  Clock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import {
  useAppStore,
  type AnswerResult,
} from '@/store/app-store';

// ─── Score Badge ────────────────────────────────────────────────────
function ScoreBadge({ score }: { score: number }) {
  const colorClass =
    score >= 8
      ? 'bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-900/40 dark:text-teal-300 dark:border-teal-800'
      : score >= 5
        ? 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/40 dark:text-amber-300 dark:border-amber-800'
        : 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-900/40 dark:text-rose-300 dark:border-rose-800';

  const label =
    score >= 8
      ? 'Excellent'
      : score >= 5
        ? 'Good'
        : 'Needs Work';

  return (
    <div className="flex items-center gap-2">
      <Badge className={`text-lg px-3 py-1 font-bold ${colorClass}`}>
        {score}/10
      </Badge>
      <span className={`text-sm font-medium ${score >= 8 ? 'text-teal-600 dark:text-teal-400' : score >= 5 ? 'text-amber-600 dark:text-amber-400' : 'text-rose-600 dark:text-rose-400'}`}>
        {label}
      </span>
    </div>
  );
}

// ─── Step 1: Job Description Input ──────────────────────────────────
function Step1() {
  const { token, interview, setInterviewSession, setInterviewLoading } =
    useAppStore();
  const [jobDescription, setJobDescription] = useState(
    interview.jobDescription || ''
  );
  const [difficulty, setDifficulty] = useState(interview.difficulty || 'Mid');
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!jobDescription.trim()) {
      setError('Please enter a job description');
      return;
    }
    if (!token) {
      setError('You must be logged in');
      return;
    }
    setError(null);
    setInterviewLoading(true);

    try {
      const res = await fetch('/api/interview/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ jobDescription, difficulty }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        const errorMsg = data.error || 'Failed to generate questions';
        throw new Error(errorMsg);
      }

      const data = await res.json();
      toast.success('10 questions generated!');
      setInterviewSession(
        data.sessionId,
        data.questions,
        jobDescription,
        difficulty
      );
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Something went wrong';
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setInterviewLoading(false);
    }
  };

  const difficultyStyles: Record<string, { icon: string; label: string; description: string; iconBg: string; iconText: string; iconBorder: string; selectedBorder: string; selectedRing: string }> = {
    Junior: {
      icon: '🌱',
      label: 'Junior',
      description: 'Entry-level positions, fundamentals',
      iconBg: 'bg-sky-50',
      iconText: 'text-sky-600',
      iconBorder: 'border-sky-200',
      selectedBorder: 'border-sky-400',
      selectedRing: 'ring-2 ring-sky-400/20',
    },
    Mid: {
      icon: '🔧',
      label: 'Mid-Level',
      description: '2-5 years experience, practical skills',
      iconBg: 'bg-violet-50',
      iconText: 'text-violet-600',
      iconBorder: 'border-violet-200',
      selectedBorder: 'border-violet-400',
      selectedRing: 'ring-2 ring-violet-400/20',
    },
    Senior: {
      icon: '🏆',
      label: 'Senior',
      description: '5+ years, architecture & leadership',
      iconBg: 'bg-orange-50',
      iconText: 'text-orange-600',
      iconBorder: 'border-orange-200',
      selectedBorder: 'border-orange-400',
      selectedRing: 'ring-2 ring-orange-400/20',
    },
  };

  const difficulties = ['Junior', 'Mid', 'Senior'];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 dark:bg-rose-950/30 px-4 py-1.5 text-sm font-medium text-rose-600 dark:text-rose-400 mb-2">
          <Sparkles className="h-4 w-4" />
          Step 1 of 3
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Paste Job Description
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Paste the job description you&apos;re preparing for, and AI will generate
          tailored interview questions.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Job Description</CardTitle>
          <CardDescription>
            Paste the full job description for the role you&apos;re targeting
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Paste the job description here... e.g., 'We are looking for a Senior Frontend Developer with experience in React, TypeScript, and modern web technologies...'"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className="min-h-[200px] resize-y text-sm leading-relaxed focus:ring-rose-500/20 focus:border-rose-500"
            disabled={interview.isLoading}
          />
          <p className="text-xs text-muted-foreground text-right">
            {jobDescription.length} characters
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Select Difficulty Level</CardTitle>
          <CardDescription>
            Choose the difficulty that matches the position
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={difficulty}
            onValueChange={setDifficulty}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3"
            disabled={interview.isLoading}
          >
            {difficulties.map((d) => {
              const style = difficultyStyles[d];
              const isSelected = difficulty === d;
              return (
                <Label
                  key={d}
                  htmlFor={`diff-${d}`}
                  className={`flex flex-col items-center gap-2 rounded-lg border-2 p-4 cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 relative ${
                    isSelected
                      ? `${style.selectedBorder} ${style.selectedRing} ${style.iconBg} shadow-sm`
                      : `${style.iconBorder} hover:${style.selectedBorder}/40`
                  }`}
                >
                  <RadioGroupItem
                    value={d}
                    id={`diff-${d}`}
                    className="sr-only"
                  />
                  <span className={`text-2xl p-1.5 rounded-lg ${style.iconBg} ${style.iconText}`}>{style.icon}</span>
                  <span className={`font-semibold text-sm ${isSelected ? style.iconText : ''}`}>{style.label}</span>
                  {isSelected && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-orange-400 text-white"
                    >
                      <CheckCircle className="h-3 w-3" />
                    </motion.span>
                  )}
                  <span className="text-xs text-muted-foreground text-center">
                    {style.description}
                  </span>
                </Label>
              );
            })}
          </RadioGroup>
        </CardContent>
      </Card>

      {error && (
        <div className="flex items-center gap-2 text-red-600 dark:text-red-400 text-sm">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          {error}
        </div>
      )}

      <div className="flex justify-center">
        <Button
          size="lg"
          onClick={handleGenerate}
          disabled={interview.isLoading || !jobDescription.trim()}
          className="gap-2 min-w-[220px] bg-gradient-to-r from-rose-500 to-orange-400 hover:from-rose-400 hover:to-orange-300 shadow-xl shadow-rose-500/25 transition-all duration-300"
        >
          {interview.isLoading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Generating Questions...
            </>
          ) : (
            <>
              <Brain className="h-5 w-5" />
              Generate 10 Questions
            </>
          )}
        </Button>
      </div>

      {interview.isLoading && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-3 py-4"
        >
          <div className="flex justify-center gap-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="h-2 w-2 rounded-full bg-rose-500"
                animate={{ scale: [1, 1.4, 1] }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            AI is analyzing the job description and crafting tailored questions...
          </p>
        </motion.div>
      )}
    </div>
  );
}

// ─── Step 2: Answer Questions ────────────────────────────────────────
function Step2() {
  const {
    token,
    interview,
    addAnswer,
    nextQuestion,
    setInterviewLoading,
    setResultsSessionId,
    setView,
  } = useAppStore();

  const [answer, setAnswer] = useState('');
  const [currentFeedback, setCurrentFeedback] =
    useState<AnswerResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [startTime] = useState(() => Date.now());
  const [elapsed, setElapsed] = useState(0);

  const { questions, currentQuestionIndex, answers } = interview;
  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const progressValue = ((answers.length) / questions.length) * 100;

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, [startTime]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Auto-focus textarea on question change
  useEffect(() => {
    setAnswer('');
    setCurrentFeedback(null);
    setError(null);
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [currentQuestionIndex]);

  const handleSubmitAnswer = async () => {
    if (!answer.trim()) {
      setError('Please write your answer before submitting');
      return;
    }
    if (answer.trim().length < 10) {
      setError('Please provide a more detailed answer (at least 10 characters)');
      return;
    }
    if (!token || !interview.sessionId) return;

    setError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/interview/evaluate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          question: currentQuestion,
          answer: answer.trim(),
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        const errorMsg = data.error || 'Failed to evaluate answer';
        throw new Error(errorMsg);
      }

      const data = await res.json();
      const result: AnswerResult = {
        question: currentQuestion,
        userAnswer: answer.trim(),
        score: data.score,
        feedback: data.feedback,
        sampleAnswer: data.sampleAnswer,
      };

      addAnswer(result);
      setCurrentFeedback(result);
      toast.success(`Answer scored ${data.score}/10`);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Something went wrong';
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = async () => {
    if (isLastQuestion) {
      // Complete the interview
      setInterviewLoading(true);
      try {
        const res = await fetch('/api/interview/complete', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            sessionId: interview.sessionId,
            answers: [...interview.answers],
          }),
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          const errorMsg = data.error || 'Failed to complete interview';
          throw new Error(errorMsg);
        }

        const data = await res.json();
        setResultsSessionId(interview.sessionId!);
        setView('results');
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Failed to complete';
        setError(errorMsg);
        toast.error(errorMsg);
      } finally {
        setInterviewLoading(false);
      }
    } else {
      nextQuestion();
    }
  };

  // Keyboard shortcut: Ctrl+Enter to submit
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        if (!currentFeedback && !isSubmitting && answer.trim().length >= 10) {
          handleSubmitAnswer();
        }
      }
    },
    [currentFeedback, isSubmitting, answer, handleSubmitAnswer]
  );

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Progress Header */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 dark:bg-rose-950/30 px-4 py-1.5 text-sm font-medium text-rose-600 dark:text-rose-400">
            <Sparkles className="h-4 w-4" />
            Step 2 of 3
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4 text-rose-500" />
              <span className="font-mono text-sm tabular-nums text-rose-500">{formatTime(elapsed)}</span>
            </div>
            <span className="text-sm text-muted-foreground font-medium">
              {answers.length + (currentFeedback ? 0 : 1)} of {questions.length} answered
            </span>
          </div>
        </div>
        <Progress
          value={progressValue}
          className="h-2 [&>div]:bg-gradient-to-r [&>div]:from-rose-500 [&>div]:to-orange-400"
        />
        <p className="text-sm text-muted-foreground">
          Question {currentQuestionIndex + 1} of {questions.length}
        </p>
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          <Card className="rounded-2xl border">
            <CardHeader>
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-orange-400 text-white text-sm font-bold">
                  {currentQuestionIndex + 1}
                </div>
                <div className="space-y-1 flex-1">
                  <CardDescription>Interview Question</CardDescription>
                  <CardTitle className="text-lg leading-relaxed">
                    {currentQuestion}
                  </CardTitle>
                </div>
              </div>
            </CardHeader>
          </Card>
        </motion.div>
      </AnimatePresence>

      {/* Answer Input */}
      {!currentFeedback && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Your Answer</CardTitle>
              <CardDescription>
                Write a detailed response as you would in a real interview
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                ref={textareaRef}
                placeholder="Type your answer here... Be as detailed as possible. Consider explaining your thought process, relevant experience, and technical concepts."
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                onKeyDown={handleKeyDown}
                className="min-h-[180px] resize-y text-sm leading-relaxed focus:ring-rose-500/20 focus:border-rose-500"
                disabled={isSubmitting}
              />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <p className={`text-xs ${answer.length > 0 && answer.length < 10 ? 'text-amber-500' : 'text-muted-foreground'}`}>
                    {answer.length} characters
                    {answer.length > 0 && answer.length < 10 && (
                      <span className="ml-1">(min. 10)</span>
                    )}
                  </p>
                  <kbd className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-border bg-muted text-[10px] text-muted-foreground font-mono">
                    Ctrl+Enter
                  </kbd>
                </div>
                {error && (
                  <span className="flex items-center gap-1 text-red-600 dark:text-red-400 text-xs">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {error}
                  </span>
                )}
              </div>
              <div className="flex justify-end">
                <Button
                  onClick={handleSubmitAnswer}
                  disabled={isSubmitting || !answer.trim() || answer.trim().length < 10}
                  className="gap-2 bg-gradient-to-r from-rose-500 to-orange-400 shadow-lg shadow-rose-500/20 hover:from-rose-400 hover:to-orange-300"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Evaluating...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Answer
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Feedback Card */}
      <AnimatePresence>
        {currentFeedback && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <Card className={`border-2 ${currentFeedback.score >= 8 ? 'border-teal-200 dark:border-teal-800' : currentFeedback.score >= 5 ? 'border-amber-200 dark:border-amber-800' : 'border-rose-200 dark:border-rose-800'}`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className={`h-5 w-5 ${currentFeedback.score >= 8 ? 'text-teal-600 dark:text-teal-400' : currentFeedback.score >= 5 ? 'text-amber-600 dark:text-amber-400' : 'text-rose-600 dark:text-rose-400'}`} />
                    <CardTitle className="text-base">Feedback</CardTitle>
                  </div>
                  <ScoreBadge score={currentFeedback.score} />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold mb-1.5 flex items-center gap-1.5">
                    <Brain className="h-4 w-4 text-primary" />
                    AI Feedback
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed bg-muted/50 rounded-lg p-3">
                    {currentFeedback.feedback}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold mb-1.5 flex items-center gap-1.5">
                    <RotateCcw className="h-4 w-4 text-muted-foreground" />
                    Sample Strong Answer
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed bg-muted/30 rounded-lg p-3 border border-border/50">
                    {currentFeedback.sampleAnswer}
                  </p>
                </div>

                <div className="flex justify-end pt-2">
                  <Button
                    onClick={handleNext}
                    disabled={interview.isLoading}
                    className={`gap-2 ${isLastQuestion ? 'bg-gradient-to-r from-rose-500 to-orange-400 shadow-lg shadow-rose-500/20 hover:from-rose-400 hover:to-orange-300' : 'border hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 dark:hover:bg-rose-950/20 dark:hover:text-rose-400 dark:hover:border-rose-800'}`}
                    variant={isLastQuestion ? 'default' : 'outline'}
                  >
                    {interview.isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Completing...
                      </>
                    ) : isLastQuestion ? (
                      <>
                        Complete Interview
                        <ArrowRight className="h-4 w-4" />
                      </>
                    ) : (
                      <>
                        Next Question
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Question Navigator Dots */}
      <div className="flex justify-center gap-2 pt-2 pb-4">
        {questions.map((_, idx) => (
          <div
            key={idx}
            className={`h-2.5 w-2.5 rounded-full transition-colors ${
              idx === currentQuestionIndex
                ? 'bg-rose-500'
                : idx < answers.length
                  ? 'bg-orange-400'
                  : 'bg-muted-foreground/20'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Main Interview View ────────────────────────────────────────────
export default function InterviewView() {
  const { interview, setView, resetInterview } = useAppStore();
  const [hasConfirmed, setHasConfirmed] = useState(false);

  const hasSession = interview.sessionId && interview.questions.length > 0;
  const step = hasSession ? 2 : 1;

  // Confirm before leaving if interview is in progress
  const handleBack = useCallback(() => {
    if (step === 2 && interview.answers.length > 0 && !hasConfirmed) {
      const confirmed = window.confirm(
        'You have an interview in progress. Are you sure you want to leave? Your progress will be lost.'
      );
      if (!confirmed) return;
    }
    resetInterview();
    setView('dashboard');
  }, [step, interview.answers.length, hasConfirmed, resetInterview, setView]);

  // Block browser navigation if interview is in progress
  useEffect(() => {
    if (step === 2 && interview.answers.length > 0) {
      const handler = (e: BeforeUnloadEvent) => {
        e.preventDefault();
      };
      window.addEventListener('beforeunload', handler);
      return () => window.removeEventListener('beforeunload', handler);
    }
  }, [step, interview.answers.length]);

  return (
    <div className="min-h-screen">
      {/* Top Nav Bar */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleBack}
            className="gap-1"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Brain className="h-4 w-4 text-rose-500" />
            <span className="font-medium text-foreground hidden sm:inline">
              InterviewAI
            </span>
          </div>
          <div className="w-[120px]" /> {/* Spacer for centering */}
        </div>
      </div>

      {/* Step Content */}
      <div className="px-4 py-8">
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Step1 />
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Step2 />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}