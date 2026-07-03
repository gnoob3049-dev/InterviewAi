'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Brain, Target, BarChart3, ArrowRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface OnboardingModalProps {
  open: boolean;
  onClose: () => void;
  onStartInterview: () => void;
}

const steps = [
  {
    icon: Brain,
    title: 'AI-Powered Questions',
    description: 'Paste any job description and our AI generates 10 tailored interview questions — 6 technical and 4 behavioral.',
    color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/50',
  },
  {
    icon: Target,
    title: 'Real-Time Scoring',
    description: 'Each answer gets scored 1-10 with detailed feedback, improvement tips, and a sample strong answer to learn from.',
    color: 'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400 border-amber-100 dark:border-amber-900/50',
  },
  {
    icon: BarChart3,
    title: 'Track Your Growth',
    description: 'See your scores improve over time with trend charts, identify strengths, and find areas to focus on.',
    color: 'bg-violet-50 text-violet-600 dark:bg-violet-950/50 dark:text-violet-400 border-violet-100 dark:border-violet-900/50',
  },
];

export function OnboardingModal({ open, onClose, onStartInterview }: OnboardingModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <Card className="w-full max-w-lg shadow-2xl border-0 overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500" />
              <CardContent className="p-6 sm:p-8">
                {/* Close button */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>

                {/* Header */}
                <div className="text-center mb-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
                    className="mx-auto mb-4 inline-flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-xl shadow-emerald-600/25"
                  >
                    <Sparkles className="size-7 text-white" />
                  </motion.div>
                  <h2 className="text-2xl font-bold text-foreground">
                    Welcome to InterviewAI! 🎉
                  </h2>
                  <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
                    You&apos;re all set up. Here&apos;s how to get the most out of your practice:
                  </p>
                </div>

                {/* Steps */}
                <div className="space-y-3 mb-8">
                  {steps.map((step, i) => (
                    <motion.div
                      key={step.title}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      className="flex items-start gap-3 p-3 rounded-xl border border-border hover:bg-muted/50 transition-colors"
                    >
                      <div className={`shrink-0 flex h-10 w-10 items-center justify-center rounded-xl border ${step.color}`}>
                        <step.icon className="h-5 w-5" />
                      </div>
                      <div className="pt-0.5">
                        <p className="font-semibold text-sm text-foreground">{step.title}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                          {step.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Keyboard shortcut tip */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mb-6 rounded-lg bg-muted/50 border border-border p-3 text-center"
                >
                  <p className="text-xs text-muted-foreground">
                    💡 <strong>Pro tip:</strong> Use <kbd className="px-1.5 py-0.5 rounded border border-border bg-background text-[10px] font-mono mx-0.5">Ctrl</kbd>+<kbd className="px-1.5 py-0.5 rounded border border-border bg-background text-[10px] font-mono mx-0.5">Enter</kbd> to quickly submit your answers during interviews
                  </p>
                </motion.div>

                {/* Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <Button
                    onClick={onStartInterview}
                    className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 shadow-lg shadow-emerald-600/20 gap-2"
                  >
                    Start Your First Interview
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    onClick={onClose}
                    className="flex-1"
                  >
                    Go to Dashboard
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}