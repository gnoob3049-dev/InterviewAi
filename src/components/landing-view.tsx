'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useAppStore } from '@/store/app-store';
import {
  Brain,
  MessageSquare,
  BarChart3,
  ArrowRight,
  Sparkles,
  Target,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: 'easeOut' },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

export default function LandingView() {
  const setView = useAppStore((s) => s.setView);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-[#0a1628]">
        {/* Decorative background elements */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-emerald-500/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-teal-500/5 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-emerald-400"
            >
              <Sparkles className="size-4" />
              AI-Powered Interview Prep
            </motion.div>

            <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Ace Your Next Interview{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                with AI
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300 sm:text-xl">
              Practice with AI-generated questions tailored to your target role.
              Get instant, actionable feedback to sharpen your answers and build
              confidence before the real thing.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button
                size="lg"
                onClick={() => setView('register')}
                className="h-13 cursor-pointer rounded-lg bg-emerald-600 px-8 text-base font-semibold text-white shadow-lg shadow-emerald-600/25 hover:bg-emerald-500"
              >
                Start Your Mock Interview
                <ArrowRight className="size-5" />
              </Button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setView('login')}
                className="text-sm text-slate-400 transition-colors hover:text-white cursor-pointer"
              >
                Already have an account?{' '}
                <span className="font-semibold text-emerald-400 hover:text-emerald-300 underline underline-offset-4">Sign In</span>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom wave fade */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* How It Works Section */}
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
            className="text-center"
          >
            <motion.h2
              variants={fadeInUp}
              custom={0}
              className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              How It Works
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              custom={1}
              className="mx-auto mt-4 max-w-xl text-lg text-slate-500"
            >
              Three simple steps to prepare like a pro
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={staggerContainer}
            className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {[
              {
                step: '01',
                icon: Target,
                title: 'Paste Your Job Description',
                description:
                  'Upload the job you\'re targeting. Our AI analyzes the requirements, skills, and qualifications to craft the perfect interview.',
                color: 'bg-emerald-50 text-emerald-600',
              },
              {
                step: '02',
                icon: MessageSquare,
                title: 'Answer AI-Generated Questions',
                description:
                  '10 tailored questions delivered one at a time. Think through each response just like a real interview scenario.',
                color: 'bg-teal-50 text-teal-600',
              },
              {
                step: '03',
                icon: BarChart3,
                title: 'Get Instant Feedback',
                description:
                  'Detailed scoring, improvement tips, and sample answers for every question so you know exactly where to focus.',
                color: 'bg-cyan-50 text-cyan-600',
              },
            ].map((item) => (
              <motion.div key={item.step} variants={fadeInUp} custom={Number(item.step)}>
                <Card className="group relative overflow-hidden border-slate-200 py-0 shadow-none transition-shadow hover:shadow-lg">
                  <CardContent className="p-6 lg:p-8">
                    <div
                      className={`mb-5 inline-flex size-12 items-center justify-center rounded-xl ${item.color}`}
                    >
                      <item.icon className="size-6" />
                    </div>
                    <div className="mb-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                      Step {item.step}
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
            className="text-center"
          >
            <motion.h2
              variants={fadeInUp}
              custom={0}
              className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              Why InterviewAI?
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              custom={1}
              className="mx-auto mt-4 max-w-xl text-lg text-slate-500"
            >
              Built to give you a competitive edge
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={staggerContainer}
            className="mt-16 grid gap-8 sm:grid-cols-3"
          >
            {[
              {
                icon: Brain,
                title: 'AI-Powered',
                description:
                  'Advanced language models generate realistic, role-specific questions that mirror what hiring managers actually ask.',
                highlights: [
                  'Role-specific questions',
                  'Contextual understanding',
                  'Adapts to any industry',
                ],
              },
              {
                icon: CheckCircle2,
                title: 'Real-Time Feedback',
                description:
                  'Get detailed analysis after every answer with actionable tips, sample responses, and a clarity score.',
                highlights: [
                  'Per-question scoring',
                  'Improvement suggestions',
                  'Sample answers',
                ],
              },
              {
                icon: TrendingUp,
                title: 'Track Progress',
                description:
                  'Review past sessions, monitor your improvement over time, and identify patterns in your performance.',
                highlights: [
                  'Session history',
                  'Score trends',
                  'Weakness detection',
                ],
              },
            ].map((feature) => (
              <motion.div key={feature.title} variants={fadeInUp} custom={2}>
                <Card className="h-full border-slate-200 py-0 shadow-none">
                  <CardContent className="p-6 lg:p-8">
                    <div className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      <feature.icon className="size-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                      {feature.description}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {feature.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2 text-sm text-slate-600"
                        >
                          <CheckCircle2 className="size-4 shrink-0 text-emerald-500" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-16 text-center"
          >
            <Button
              size="lg"
              onClick={() => setView('register')}
              className="h-12 cursor-pointer rounded-lg bg-emerald-600 px-8 text-base font-semibold text-white shadow-lg shadow-emerald-600/25 hover:bg-emerald-500"
            >
              Get Started for Free
              <ArrowRight className="size-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500">
                <Brain className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">InterviewAI</span>
            </div>
            <p className="text-sm text-center md:text-left">
              AI-powered interview preparation. Practice smarter, not harder.
            </p>
            <p className="text-xs text-slate-500">
              &copy; {new Date().getFullYear()} InterviewAI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}