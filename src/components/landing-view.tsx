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
  Shield,
  Zap,
  Users,
  Star,
  Award,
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

// Floating animation for decorative elements
const float = {
  animate: {
    y: [0, -12, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

const floatSlow = {
  animate: {
    y: [0, -8, 0],
    transition: {
      duration: 5.5,
      repeat: Infinity,
      ease: 'easeInOut',
      delay: 1,
    },
  },
};

const floatRotate = {
  animate: {
    y: [0, -10, 0],
    rotate: [0, 3, -3, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut',
      delay: 0.5,
    },
  },
};

export default function LandingView() {
  const setView = useAppStore((s) => s.setView);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0D0B1A]">
        {/* Gradient mesh background */}
        <div className="gradient-mesh pointer-events-none absolute inset-0" />

        {/* Noise overlay */}
        <div className="noise-overlay pointer-events-none absolute inset-0" />

        {/* Animated decorative background elements */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-rose-500/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-teal-500/5 blur-3xl" />
          <div className="absolute top-1/2 left-1/3 h-[300px] w-[300px] rounded-full bg-amber-500/3 blur-3xl" />
          {/* Floating decorative shapes */}
          <motion.div
            {...float}
            className="absolute top-1/4 right-[15%] h-2 w-2 rounded-full bg-rose-400/30"
          />
          <motion.div
            {...floatSlow}
            className="absolute top-1/3 right-[25%] h-1.5 w-1.5 rounded-full bg-teal-400/20"
          />
          <motion.div
            {...float}
            className="absolute bottom-1/3 left-[20%] h-2.5 w-2.5 rounded-full bg-amber-400/20"
          />
          <motion.div
            {...floatSlow}
            className="absolute top-2/3 right-[10%] h-1 w-1 rounded-full bg-rose-300/25"
          />
          <motion.div
            {...floatRotate}
            className="absolute top-[20%] left-[45%] h-16 w-16 rounded-full bg-rose-500/5 blur-sm"
          />
          <motion.div
            {...floatSlow}
            className="absolute bottom-[25%] right-[30%] h-10 w-10 rounded-2xl bg-teal-500/5 blur-sm rotate-45"
          />
          {/* Grid pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          {/* Asymmetric Layout: Text LEFT (60%), Decorative RIGHT (40%) */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
            {/* LEFT — Text Content */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              >
                {/* Primary Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                  className="mb-6 inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-white/5 backdrop-blur-sm px-4 py-1.5 text-sm text-rose-300"
                >
                  <Sparkles className="size-4" />
                  AI-Powered Interview Prep
                  <span className="ml-1 rounded-full bg-gradient-to-r from-rose-500/30 to-orange-400/30 px-2 py-0.5 text-xs font-semibold text-orange-300">
                    Free
                  </span>
                </motion.div>

                {/* H1 with gradient text */}
                <h1 className="max-w-xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
                  Ace Your Next Interview
                  <span className="block mt-1 bg-gradient-to-r from-rose-400 via-orange-300 to-amber-400 bg-clip-text text-transparent">
                    with Confidence
                  </span>
                </h1>

                <p className="mt-6 max-w-lg text-lg text-slate-400 sm:text-xl leading-relaxed">
                  Practice with AI-generated questions tailored to your target role.
                  Get instant, actionable feedback to sharpen your answers and build
                  confidence before the real thing.
                </p>

                {/* Social proof avatars */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="mt-6 flex items-center gap-1.5"
                >
                  <div className="flex -space-x-2.5">
                    {['bg-rose-500', 'bg-teal-500', 'bg-amber-500', 'bg-violet-500'].map((color, i) => (
                      <div
                        key={i}
                        className={`h-8 w-8 rounded-full ${color} border-2 border-[#0D0B1A] flex items-center justify-center text-[11px] font-bold text-white shadow-lg`}
                      >
                        {['J', 'S', 'A', 'M'][i]}
                      </div>
                    ))}
                  </div>
                  <div className="ml-3 text-sm text-slate-500">
                    <span className="text-white font-medium">2,000+</span> interviews practiced
                  </div>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4"
                >
                  <Button
                    size="lg"
                    onClick={() => setView('register')}
                    className="h-13 cursor-pointer rounded-2xl bg-gradient-to-r from-rose-500 to-orange-400 px-8 text-base font-semibold text-white shadow-xl shadow-rose-500/25 hover:from-rose-400 hover:to-orange-300 hover:shadow-rose-500/35 transition-all duration-300"
                  >
                    Start Your Mock Interview
                    <ArrowRight className="size-5 ml-1" />
                  </Button>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setView('login')}
                    className="text-sm text-slate-500 transition-colors hover:text-slate-300 cursor-pointer"
                  >
                    Already have an account?{' '}
                    <span className="font-semibold text-rose-400 hover:text-rose-300 underline underline-offset-4">
                      Sign In
                    </span>
                  </motion.button>
                </motion.div>
              </motion.div>
            </div>

            {/* RIGHT — Decorative Glassmorphism Card Mockup */}
            <div className="hidden lg:flex lg:col-span-2 justify-center items-center">
              <motion.div
                initial={{ opacity: 0, x: 40, rotateY: -5 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
                {...floatRotate}
                className="w-full max-w-sm"
              >
                <Card className="glass rounded-3xl p-0 shadow-2xl shadow-rose-500/10 border-white/10">
                  <CardContent className="p-6">
                    {/* Card header mockup */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-2.5">
                        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-rose-500 to-orange-400 flex items-center justify-center">
                          <Brain className="size-4 text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">InterviewAI</p>
                          <p className="text-[10px] text-slate-400">Mock Interview #12</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 rounded-full bg-teal-500/20 px-2.5 py-1">
                        <div className="h-1.5 w-1.5 rounded-full bg-teal-400 animate-pulse" />
                        <span className="text-[10px] font-medium text-teal-300">Live</span>
                      </div>
                    </div>

                    {/* Score section */}
                    <div className="rounded-2xl bg-white/5 border border-white/5 p-4 mb-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs text-slate-400 font-medium">Overall Score</span>
                        <span className="text-lg font-bold bg-gradient-to-r from-rose-400 to-orange-400 bg-clip-text text-transparent">
                          8.5/10
                        </span>
                      </div>
                      {/* Score bars */}
                      {[
                        { label: 'Clarity', score: 9, color: 'bg-teal-500', width: 'w-9/10' },
                        { label: 'Relevance', score: 8, color: 'bg-teal-500', width: 'w-4/5' },
                        { label: 'Confidence', score: 7, color: 'bg-amber-500', width: 'w-7/10' },
                        { label: 'Structure', score: 9, color: 'bg-teal-500', width: 'w-9/10' },
                      ].map((bar) => (
                        <div key={bar.label} className="flex items-center gap-3 mb-2 last:mb-0">
                          <span className="text-[11px] text-slate-500 w-20 shrink-0">{bar.label}</span>
                          <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${bar.score * 10}%` }}
                              transition={{ delay: 0.8, duration: 1, ease: 'easeOut' }}
                              className={`h-full rounded-full ${bar.color}`}
                            />
                          </div>
                          <span className="text-[11px] text-slate-400 w-5 text-right">{bar.score}</span>
                        </div>
                      ))}
                    </div>

                    {/* Badges row */}
                    <div className="flex items-center gap-2">
                      {[
                        { label: 'Top Answer', color: 'bg-amber-500/15 text-amber-400 border-amber-500/20' },
                        { label: 'Detailed', color: 'bg-teal-500/15 text-teal-400 border-teal-500/20' },
                      ].map((badge) => (
                        <span
                          key={badge.label}
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-medium ${badge.color}`}
                        >
                          <Award className="h-2.5 w-2.5" />
                          {badge.label}
                        </span>
                      ))}
                    </div>

                    {/* Fake AI feedback */}
                    <div className="mt-4 rounded-xl bg-white/5 border border-white/5 p-3">
                      <div className="flex items-center gap-2 mb-1.5">
                        <Sparkles className="size-3 text-rose-400" />
                        <span className="text-[10px] font-semibold text-rose-400">AI Feedback</span>
                      </div>
                      <p className="text-[11px] leading-relaxed text-slate-500">
                        Excellent use of the STAR method. Consider adding more specific metrics to strengthen your impact...
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Floating mini card behind */}
                <div className="absolute -bottom-4 -left-4 w-40 rounded-2xl glass border-white/10 p-3 shadow-xl shadow-black/20">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center">
                      <TrendingUp className="size-3 text-white" />
                    </div>
                    <span className="text-[10px] font-semibold text-white">Progress</span>
                  </div>
                  <p className="text-[10px] text-slate-500">+23% improvement</p>
                  <div className="mt-1.5 h-1 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-teal-500 to-teal-400" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom wave fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* How It Works Section */}
      <section className="bg-background px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
            className="text-center"
          >
            <motion.div variants={fadeInUp} custom={0} className="mb-3">
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-rose-600 bg-rose-50 border border-rose-100 rounded-full px-3 py-1 dark:text-rose-400 dark:bg-rose-500/10 dark:border-rose-500/20">
                <Zap className="h-3.5 w-3.5" />
                Simple Process
              </span>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              custom={1}
              className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              How It Works
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              custom={2}
              className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground"
            >
              Three simple steps to prepare like a pro
            </motion.p>
          </motion.div>

          {/* Bento-style asymmetric grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={staggerContainer}
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {[
              {
                step: '01',
                icon: Target,
                title: 'Paste Job Description',
                description:
                  'Upload the job you\'re targeting. Our AI analyzes the requirements, skills, and qualifications to craft the perfect interview.',
                color: 'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20',
                gradient: 'from-rose-500 to-orange-400',
                stepGradient: 'from-rose-500/10 to-orange-400/5',
                span: 'sm:col-span-2 lg:col-span-2',
              },
              {
                step: '02',
                icon: MessageSquare,
                title: 'Answer AI Questions',
                description:
                  '10 tailored questions delivered one at a time. Think through each response just like a real interview scenario.',
                color: 'bg-teal-50 text-teal-600 border-teal-100 dark:bg-teal-500/10 dark:text-teal-400 dark:border-teal-500/20',
                gradient: 'from-teal-500 to-emerald-400',
                stepGradient: 'from-teal-500/10 to-emerald-400/5',
                span: '',
              },
              {
                step: '03',
                icon: BarChart3,
                title: 'Get Instant Feedback',
                description:
                  'Detailed scoring, improvement tips, and sample answers for every question so you know exactly where to focus.',
                color: 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20',
                gradient: 'from-amber-500 to-orange-400',
                stepGradient: 'from-amber-500/10 to-orange-400/5',
                span: '',
              },
            ].map((item) => (
              <motion.div key={item.step} variants={fadeInUp} custom={Number(item.step)} className={item.span}>
                <Card className="group relative overflow-hidden rounded-2xl border-border/60 bg-card py-0 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  {/* Top gradient bar on hover */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  <CardContent className="p-6 lg:p-8">
                    <div className="flex items-center gap-3 mb-5">
                      <div
                        className={`inline-flex size-12 items-center justify-center rounded-xl border ${item.color}`}
                      >
                        <item.icon className="size-6" />
                      </div>
                      <div className={`absolute top-4 right-4 text-6xl font-black bg-gradient-to-br ${item.stepGradient} bg-clip-text text-transparent select-none leading-none`}>
                        {item.step}
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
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
      <section className="bg-muted/50 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
            className="text-center"
          >
            <motion.div variants={fadeInUp} custom={0} className="mb-3">
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-600 bg-teal-50 border border-teal-100 rounded-full px-3 py-1 dark:text-teal-400 dark:bg-teal-500/10 dark:border-teal-500/20">
                <Star className="h-3.5 w-3.5" />
                Why Choose Us
              </span>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              custom={1}
              className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Why InterviewAI?
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              custom={2}
              className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground"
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
                color: 'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20',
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
                color: 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20',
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
                color: 'bg-teal-50 text-teal-600 border-teal-100 dark:bg-teal-500/10 dark:text-teal-400 dark:border-teal-500/20',
              },
            ].map((feature) => (
              <motion.div key={feature.title} variants={fadeInUp} custom={3}>
                <Card className="h-full rounded-2xl border-border/60 bg-card py-0 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <CardContent className="p-6 lg:p-8">
                    <div className={`mb-4 inline-flex size-11 items-center justify-center rounded-xl border ${feature.color}`}>
                      <feature.icon className="size-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground mb-4">
                      {feature.description}
                    </p>
                    <ul className="space-y-2.5">
                      {feature.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-50 dark:bg-teal-500/10">
                            <CheckCircle2 className="h-3.5 w-3.5 text-teal-500 dark:text-teal-400" />
                          </div>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center"
          >
            {[
              { icon: Users, value: '2,000+', label: 'Users' },
              { icon: MessageSquare, value: '20,000+', label: 'Questions Answered' },
              { icon: BarChart3, value: '5,000+', label: 'Sessions Completed' },
              { icon: Shield, value: '100%', label: 'Private & Secure' },
            ].map((stat) => (
              <div key={stat.label} className="space-y-1">
                <stat.icon className="h-5 w-5 text-rose-500 mx-auto mb-1" />
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 text-center"
          >
            <Button
              size="lg"
              onClick={() => setView('register')}
              className="h-12 cursor-pointer rounded-2xl bg-gradient-to-r from-rose-500 to-orange-400 px-8 text-base font-semibold text-white shadow-xl shadow-rose-500/25 hover:from-rose-400 hover:to-orange-300 hover:shadow-rose-500/35 transition-all duration-300"
            >
              Get Started for Free
              <ArrowRight className="size-5 ml-1" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0D0B1A] text-slate-400">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-rose-500 to-orange-400 shadow-lg shadow-rose-500/20">
                <Brain className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">InterviewAI</span>
            </div>
            <p className="text-sm text-center md:text-left max-w-sm text-slate-500">
              AI-powered interview preparation platform. Practice smarter, build confidence, land your dream job.
            </p>
            <p className="text-xs text-slate-600">
              &copy; {new Date().getFullYear()} InterviewAI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}