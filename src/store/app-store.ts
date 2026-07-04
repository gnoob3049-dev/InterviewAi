import { create } from 'zustand';

export type AppView =
  | 'landing'
  | 'login'
  | 'register'
  | 'dashboard'
  | 'new-interview'
  | 'results'
  | 'session-detail';

export interface AnswerResult {
  question: string;
  userAnswer: string;
  score: number;
  feedback: string;
  sampleAnswer: string;
}

export interface SessionSummary {
  id: string;
  jobDescription: string;
  difficulty: string;
  averageScore: number | null;
  status: string;
  createdAt: string;
  questionCount?: number;
}

export interface InterviewState {
  sessionId: string | null;
  questions: string[];
  currentQuestionIndex: number;
  answers: AnswerResult[];
  jobDescription: string;
  difficulty: string;
  isLoading: boolean;
}

interface AppState {
  // Navigation
  view: AppView;
  setView: (view: AppView) => void;

  // Auth
  token: string | null;
  user: { userId: string; email: string; name: string } | null;
  setAuth: (token: string, user: { userId: string; email: string; name: string }) => void;
  logout: () => void;

  // Interview
  interview: InterviewState;
  setInterviewSession: (sessionId: string, questions: string[], jobDescription: string, difficulty: string) => void;
  setCurrentQuestion: (index: number) => void;
  addAnswer: (answer: AnswerResult) => void;
  nextQuestion: () => void;
  resetInterview: () => void;
  setInterviewLoading: (loading: boolean) => void;

  // Results
  resultsSessionId: string | null;
  setResultsSessionId: (id: string) => void;

  // Session Detail
  detailSessionId: string | null;
  setDetailSessionId: (id: string) => void;

  // Onboarding
  hasSeenOnboarding: boolean;
  setHasSeenOnboarding: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Navigation
  view: 'landing',
  setView: (view) => set({ view }),

  // Auth
  token: typeof window !== 'undefined' ? localStorage.getItem('interview-ai-token') : null,
  user: typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('interview-ai-user') || 'null') : null,
  setAuth: (token, user) => {
    localStorage.setItem('interview-ai-token', token);
    localStorage.setItem('interview-ai-user', JSON.stringify(user));
    set({ token, user });
  },
  logout: () => {
    localStorage.removeItem('interview-ai-token');
    localStorage.removeItem('interview-ai-user');
    set({ token: null, user: null, view: 'landing' });
  },

  // Interview
  interview: {
    sessionId: null,
    questions: [],
    currentQuestionIndex: 0,
    answers: [],
    jobDescription: '',
    difficulty: 'Mid',
    isLoading: false,
  },
  setInterviewSession: (sessionId, questions, jobDescription, difficulty) =>
    set((state) => ({
      interview: { ...state.interview, sessionId, questions, currentQuestionIndex: 0, answers: [], jobDescription, difficulty }
    })),
  setCurrentQuestion: (index) =>
    set((state) => ({
      interview: { ...state.interview, currentQuestionIndex: index }
    })),
  addAnswer: (answer) =>
    set((state) => ({
      interview: { ...state.interview, answers: [...state.interview.answers, answer] }
    })),
  nextQuestion: () =>
    set((state) => ({
      interview: { ...state.interview, currentQuestionIndex: state.interview.currentQuestionIndex + 1 }
    })),
  resetInterview: () =>
    set({
      interview: {
        sessionId: null,
        questions: [],
        currentQuestionIndex: 0,
        answers: [],
        jobDescription: '',
        difficulty: 'Mid',
        isLoading: false,
      }
    }),
  setInterviewLoading: (loading) =>
    set((state) => ({
      interview: { ...state.interview, isLoading: loading }
    })),

  // Results
  resultsSessionId: null as string | null,
  setResultsSessionId: (id: string | null) => set({ resultsSessionId: id }),

  // Session Detail
  detailSessionId: null as string | null,
  setDetailSessionId: (id: string | null) => set({ detailSessionId: id }),

  // Onboarding
  hasSeenOnboarding: typeof window !== 'undefined' ? localStorage.getItem('interview-ai-onboarded') === 'true' : false,
  setHasSeenOnboarding: () => {
    localStorage.setItem('interview-ai-onboarded', 'true');
    set({ hasSeenOnboarding: true });
  },
}));