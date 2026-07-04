'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { z } from 'zod';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { useAppStore } from '@/store/app-store';
import { Mail, Lock, User, ArrowLeft, Loader2, Sparkles, Brain, Eye, EyeOff, CheckCircle2, MessageSquare, BarChart3 } from 'lucide-react';

const registerSchema = z
  .object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

type RegisterForm = z.infer<typeof registerSchema>;
type LoginForm = z.infer<typeof loginSchema>;

type Tab = 'login' | 'register';

interface FieldError {
  field: string;
  message: string;
}

export default function AuthView() {
  const { setView, setAuth } = useAppStore();
  const [tab, setTab] = useState<Tab>('register');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<FieldError[]>([]);
  const [apiError, setApiError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Register state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const clearErrors = () => {
    setErrors([]);
    setApiError('');
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    clearErrors();

    const result = registerSchema.safeParse({
      name: regName,
      email: regEmail,
      password: regPassword,
      confirmPassword: regConfirmPassword,
    });

    if (!result.success) {
      const fieldErrors = result.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      }));
      setErrors(fieldErrors);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: result.data.name,
          email: result.data.email,
          password: result.data.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        const errorMsg = data.error || 'Registration failed. Please try again.';
        setApiError(errorMsg);
        toast.error(errorMsg);
        return;
      }

      toast.success('Account created successfully!');
      setAuth(data.token, { userId: data.user.userId, email: data.user.email, name: data.user.name });
      setView('dashboard');
    } catch {
      const errorMsg = 'Something went wrong. Please try again.';
      setApiError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    clearErrors();

    const result = loginSchema.safeParse({
      email: loginEmail,
      password: loginPassword,
    });

    if (!result.success) {
      const fieldErrors = result.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      }));
      setErrors(fieldErrors);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: result.data.email,
          password: result.data.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        const errorMsg = data.error || 'Login failed. Please check your credentials.';
        setApiError(errorMsg);
        toast.error(errorMsg);
        return;
      }

      toast.success('Welcome back!');
      setAuth(data.token, { userId: data.user.userId, email: data.user.email, name: data.user.name });
      setView('dashboard');
    } catch {
      const errorMsg = 'Something went wrong. Please try again.';
      setApiError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const getFieldError = (field: string) =>
    errors.find((e) => e.field === field)?.message;

  return (
    <div className="flex min-h-screen relative overflow-hidden">
      {/* LEFT PANEL — Decorative (hidden on mobile) */}
      <div className="hidden lg:flex lg:w-[45%] xl:w-[42%] relative bg-gradient-to-br from-[#0D0B1A] to-[#1a1030] flex-col items-center justify-center p-8 xl:p-12">
        {/* Gradient mesh */}
        <div className="gradient-mesh pointer-events-none absolute inset-0" />
        <div className="noise-overlay pointer-events-none absolute inset-0" />

        {/* Decorative floating shapes */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[15%] left-[10%] h-24 w-24 rounded-full bg-rose-500/8 blur-xl"
          />
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, -3, 3, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute top-[60%] right-[15%] h-32 w-32 rounded-3xl bg-teal-500/6 blur-xl rotate-12"
          />
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute bottom-[20%] left-[25%] h-16 w-16 rounded-2xl bg-amber-500/8 blur-lg rotate-45"
          />
          <motion.div
            animate={{ y: [0, -8, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute top-[35%] right-[8%] h-20 w-20 rounded-full bg-rose-400/5 blur-xl"
          />
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
            className="absolute bottom-[40%] left-[60%] h-3 w-3 rounded-full bg-rose-400/30"
          />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
            className="absolute top-[25%] right-[35%] h-2 w-2 rounded-full bg-teal-400/25"
          />
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 2.5 }}
            className="absolute bottom-[30%] left-[15%] h-2.5 w-2.5 rounded-full bg-amber-400/25"
          />
        </div>

        {/* Centered content */}
        <div className="relative z-10 max-w-sm text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mb-6 inline-flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-orange-400 shadow-xl shadow-rose-500/30"
          >
            <Brain className="size-8 text-white" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-2xl font-bold text-white mb-3"
          >
            Welcome to{' '}
            <span className="bg-gradient-to-r from-rose-400 to-orange-400 bg-clip-text text-transparent">
              InterviewAI
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-slate-400 text-sm leading-relaxed mb-8"
          >
            Practice smarter, build confidence, and land your dream job with AI-powered mock interviews.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="space-y-4 text-left"
          >
            {[
              { icon: MessageSquare, text: 'AI-generated interview questions tailored to your role' },
              { icon: BarChart3, text: 'Instant scoring with detailed improvement feedback' },
              { icon: Sparkles, text: 'Track your progress across multiple sessions' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.4 }}
                className="flex items-start gap-3"
              >
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-500/20 mt-0.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-rose-400" />
                </div>
                <span className="text-sm text-slate-400 leading-relaxed">{item.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* RIGHT PANEL — Form Area */}
      <div className="flex flex-1 flex-col items-center justify-center bg-background px-4 py-12 relative">
        {/* Subtle gradient mesh in background */}
        <div className="gradient-mesh pointer-events-none absolute inset-0 opacity-40" />

        {/* Decorative blobs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-rose-100/40 dark:bg-rose-500/5 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-teal-100/40 dark:bg-teal-500/5 blur-3xl" />
        </div>

        {/* Back link */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          onClick={() => setView('landing')}
          className="mb-8 flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground relative z-10 cursor-pointer"
        >
          <ArrowLeft className="size-4" />
          Back to Home
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-full max-w-md relative z-10"
        >
          {/* Mobile branding — shown only when left panel is hidden */}
          <div className="lg:hidden mb-6 text-center">
            <div className="mx-auto mb-3 inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-orange-400 shadow-lg shadow-rose-500/25">
              <Brain className="size-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-foreground">InterviewAI</h1>
          </div>

          <Card className="glass rounded-2xl py-0 shadow-xl shadow-rose-500/5">
            <CardContent className="p-6 sm:p-8">
              {/* Branding (desktop only) */}
              <div className="hidden lg:block mb-6 text-center">
                <h1 className="text-xl font-bold text-foreground">InterviewAI</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  {tab === 'register'
                    ? 'Create your account to get started'
                    : 'Welcome back! Sign in to continue'}
                </p>
              </div>

              {/* Mobile subtitle */}
              <div className="lg:hidden mb-6 text-center">
                <p className="text-sm text-muted-foreground">
                  {tab === 'register'
                    ? 'Create your account to get started'
                    : 'Welcome back! Sign in to continue'}
                </p>
              </div>

              {/* Tab Toggle */}
              <div className="mb-6 flex rounded-xl bg-muted/80 p-1">
                {(['login', 'register'] as Tab[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setTab(t);
                      clearErrors();
                    }}
                    className={`relative flex-1 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                      tab === t
                        ? 'bg-background text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {t === 'login' ? 'Sign In' : 'Create Account'}
                  </button>
                ))}
              </div>

              {/* API Error */}
              <AnimatePresence>
                {apiError && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400"
                  >
                    {apiError}
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence mode="wait">
                {tab === 'register' ? (
                  <motion.form
                    key="register-form"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleRegister}
                    className="space-y-4"
                    noValidate
                  >
                    {/* Name */}
                    <div className="space-y-2">
                      <Label htmlFor="reg-name" className="text-sm font-medium">Full Name</Label>
                      <div className="relative">
                        <User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          id="reg-name"
                          placeholder="John Doe"
                          className="pl-10 h-11 rounded-xl border-border focus:border-rose-500 focus:ring-rose-500/20"
                          value={regName}
                          onChange={(e) => setRegName(e.target.value)}
                          autoComplete="name"
                        />
                      </div>
                      {getFieldError('name') && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-sm text-rose-500"
                        >
                          {getFieldError('name')}
                        </motion.p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <Label htmlFor="reg-email" className="text-sm font-medium">Email</Label>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          id="reg-email"
                          type="email"
                          placeholder="you@example.com"
                          className="pl-10 h-11 rounded-xl border-border focus:border-rose-500 focus:ring-rose-500/20"
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                          autoComplete="email"
                        />
                      </div>
                      {getFieldError('email') && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-sm text-rose-500"
                        >
                          {getFieldError('email')}
                        </motion.p>
                      )}
                    </div>

                    {/* Password */}
                    <div className="space-y-2">
                      <Label htmlFor="reg-password" className="text-sm font-medium">Password</Label>
                      <div className="relative">
                        <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          id="reg-password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Min. 6 characters"
                          className="pl-10 pr-10 h-11 rounded-xl border-border focus:border-rose-500 focus:ring-rose-500/20"
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                          autoComplete="new-password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {getFieldError('password') && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-sm text-rose-500"
                        >
                          {getFieldError('password')}
                        </motion.p>
                      )}
                    </div>

                    {/* Confirm Password */}
                    <div className="space-y-2">
                      <Label htmlFor="reg-confirm" className="text-sm font-medium">Confirm Password</Label>
                      <div className="relative">
                        <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          id="reg-confirm"
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="Repeat your password"
                          className="pl-10 pr-10 h-11 rounded-xl border-border focus:border-rose-500 focus:ring-rose-500/20"
                          value={regConfirmPassword}
                          onChange={(e) => setRegConfirmPassword(e.target.value)}
                          autoComplete="new-password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {getFieldError('confirmPassword') && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-sm text-rose-500"
                        >
                          {getFieldError('confirmPassword')}
                        </motion.p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      className="h-11 w-full cursor-pointer rounded-xl bg-gradient-to-r from-rose-500 to-orange-400 font-semibold text-white hover:from-rose-400 hover:to-orange-300 shadow-lg shadow-rose-500/20 transition-all duration-300 mt-2"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="size-4 animate-spin" />
                          Creating Account...
                        </>
                      ) : (
                        <>
                          <Sparkles className="size-4 mr-1" />
                          Create Account
                        </>
                      )}
                    </Button>
                  </motion.form>
                ) : (
                  <motion.form
                    key="login-form"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleLogin}
                    className="space-y-4"
                    noValidate
                  >
                    {/* Email */}
                    <div className="space-y-2">
                      <Label htmlFor="login-email" className="text-sm font-medium">Email</Label>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          id="login-email"
                          type="email"
                          placeholder="you@example.com"
                          className="pl-10 h-11 rounded-xl border-border focus:border-rose-500 focus:ring-rose-500/20"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          autoComplete="email"
                        />
                      </div>
                      {getFieldError('email') && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-sm text-rose-500"
                        >
                          {getFieldError('email')}
                        </motion.p>
                      )}
                    </div>

                    {/* Password */}
                    <div className="space-y-2">
                      <Label htmlFor="login-password" className="text-sm font-medium">Password</Label>
                      <div className="relative">
                        <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          id="login-password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter your password"
                          className="pl-10 pr-10 h-11 rounded-xl border-border focus:border-rose-500 focus:ring-rose-500/20"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          autoComplete="current-password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {getFieldError('password') && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-sm text-rose-500"
                        >
                          {getFieldError('password')}
                        </motion.p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      className="h-11 w-full cursor-pointer rounded-xl bg-gradient-to-r from-rose-500 to-orange-400 font-semibold text-white hover:from-rose-400 hover:to-orange-300 shadow-lg shadow-rose-500/20 transition-all duration-300 mt-2"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="size-4 animate-spin" />
                          Signing In...
                        </>
                      ) : (
                        'Sign In'
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}