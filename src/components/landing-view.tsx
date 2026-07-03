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

export default function LandingView() {
  const setView = useAppStore((s) => s.setView);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-[#0a1628]">
        {/* Animated decorative background elements */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-emerald-500/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-teal-500/5 blur-3xl" />
          {/* Floating decorative shapes */}
          <motion.div
            {...float}
            className="absolute top-1/4 right-[15%] h-2 w-2 rounded-full bg-emerald-400/30"
          />
          <motion.div
            {...floatSlow}
            className="absolute top-1/3 right-[25%] h-1.5 w-1.5 rounded-full bg-teal-400/20"
          />
          <motion.div
            {...float}
            className="absolute bottom-1/3 left-[20%] h-2.5 w-2.5 rounded-full bg-emerald-400/20"
          />
          <motion.div
            {...floatSlow}
            className="absolute top-2/3 right-[10%] h-1 w-1 rounded-full bg-emerald-300/25"
          />
          {/* Grid pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: '40px 40px',
            }}
          />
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
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm px-4 py-1.5 text-sm text-emerald-400"
            >
              <Sparkles className="size-4" />
              AI-Powered Interview Prep
              <span className="ml-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-xs font-semibold">
                Free
              </span>
            </motion.div>

            <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
              Ace Your Next Interview{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
                with AI
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300 sm:text-xl leading-relaxed">
              Practice with AI-generated questions tailored to your target role.
              Get instant, actionable feedback to sharpen your answers and build
              confidence before the real thing.
            </p>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-6 flex items-center justify-center gap-1.5"
            >
              <div className="flex -space-x-2">
                {['bg-violet-500', 'bg-amber-500', 'bg-sky-500', 'bg-rose-500'].map((color, i) => (
                  <div
                    key={i}
                    className={`h-7 w-7 rounded-full ${color} border-2 border-slate-900 flex items-center justify-center text-[10px] font-bold text-white`}
                  >
                    {['J', 'S', 'A', 'M'][i]}
                  </div>
                ))}
              </div>
              <div className="ml-2 text-sm text-slate-400">
                <span className="text-white font-medium">2,000+</span> interviews practiced
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button
                size="lg"
                onClick={() => setView('register')}
                className="h-13 cursor-pointer rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-8 text-base font-semibold text-white shadow-xl shadow-emerald-600/25 hover:from-emerald-400 hover:to-emerald-500 hover:shadow-emerald-500/30 transition-all duration-300"
              >
                Start Your Mock Interview
                <ArrowRight className="size-5 ml-1" />
              </Button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setView('login')}
                className="text-sm text-slate-400 transition-colors hover:text-white cursor-pointer"
              >
                Already have an account?{' '}
                <span className="font-semibold text-emerald-400 hover:text-emerald-300 underline underline-offset-4">
                  Sign In
                </span>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom wave fade */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />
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
            <motion.div variants={fadeInUp} custom={0} className="mb-3">
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 bg-emerald-50 rounded-full px-3 py-1">
                <Zap className="h-3.5 w-3.5" />
                Simple Process
              </span>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              custom={1}
              className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              How It Works
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              custom={2}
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
                title: 'Paste Job Description',
                description:
                  'Upload the job you\'re targeting. Our AI analyzes the requirements, skills, and qualifications to craft the perfect interview.',
                color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
                gradient: 'from-emerald-500 to-teal-500',
              },
              {
                step: '02',
                icon: MessageSquare,
                title: 'Answer AI Questions',
                description:
                  '10 tailored questions delivered one at a time. Think through each response just like a real interview scenario.',
                color: 'bg-teal-50 text-teal-600 border-teal-100',
                gradient: 'from-teal-500 to-cyan-500',
              },
              {
                step: '03',
                icon: BarChart3,
                title: 'Get Instant Feedback',
                description:
                  'Detailed scoring, improvement tips, and sample answers for every question so you know exactly where to focus.',
                color: 'bg-cyan-50 text-cyan-600 border-cyan-100',
                gradient: 'from-cyan-500 to-sky-500',
              },
            ].map((item) => (
              <motion.div key={item.step} variants={fadeInUp} custom={Number(item.step)}>
                <Card className="group relative overflow-hidden border-slate-200 py-0 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  {/* Top gradient bar on hover */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  <CardContent className="p-6 lg:p-8">
                    <div className="flex items-center gap-3 mb-5">
                      <div
                        className={`inline-flex size-12 items-center justify-center rounded-xl border ${item.color}`}
                      >
                        <item.icon className="size-6" />
                      </div>
                      <div className="text-2xl font-black text-slate-100 group-hover:text-slate-200 transition-colors">
                        {item.step}
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-500">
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
      <section className="bg-gradient-to-b from-slate-50 to-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
            className="text-center"
          >
            <motion.div variants={fadeInUp} custom={0} className="mb-3">
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 bg-emerald-50 rounded-full px-3 py-1">
                <Star className="h-3.5 w-3.5" />
                Why Choose Us
              </span>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              custom={1}
              className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              Why InterviewAI?
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              custom={2}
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
                color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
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
                color: 'bg-amber-50 text-amber-600 border-amber-100',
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
                color: 'bg-violet-50 text-violet-600 border-violet-100',
              },
            ].map((feature) => (
              <motion.div key={feature.title} variants={fadeInUp} custom={3}>
                <Card className="h-full border-slate-200 py-0 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <CardContent className="p-6 lg:p-8">
                    <div className={`mb-4 inline-flex size-11 items-center justify-center rounded-xl border ${feature.color}`}>
                      <feature.icon className="size-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-500 mb-4">
                      {feature.description}
                    </p>
                    <ul className="space-y-2.5">
                      {feature.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2 text-sm text-slate-600"
                        >
                          <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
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
                <stat.icon className="h-5 w-5 text-emerald-500 mx-auto mb-1" />
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-xs text-slate-500">{stat.label}</p>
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
              className="h-12 cursor-pointer rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-8 text-base font-semibold text-white shadow-xl shadow-emerald-600/25 hover:from-emerald-400 hover:to-emerald-500 transition-all duration-300"
            >
              Get Started for Free
              <ArrowRight className="size-5 ml-1" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600">
                <Brain className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">InterviewAI</span>
            </div>
            <p className="text-sm text-center md:text-left max-w-sm">
              AI-powered interview preparation platform. Practice smarter, build confidence, land your dream job.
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