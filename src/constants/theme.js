export const DARK_THEME = {
  mode: 'dark',
  bg: '#0b1120',
  surface: '#111827',
  card: '#1e293b',
  cardBorder: '#334155',
  inputBg: '#0f172a',
  text: '#f8fafc',
  textSecondary: '#94a3b8',
  textMuted: '#64748b',
  primary: '#6366f1',
  primarySoft: 'rgba(99, 102, 241, 0.16)',
  success: '#10b981',
  successSoft: 'rgba(16, 185, 129, 0.16)',
  warning: '#f59e0b',
  warningSoft: 'rgba(245, 158, 11, 0.16)',
  danger: '#ef4444',
  dangerSoft: 'rgba(239, 68, 68, 0.16)',
  chipBg: '#1e293b',
  shadow: '#000000',
};

export const LIGHT_THEME = {
  mode: 'light',
  bg: '#f1f5f9',
  surface: '#ffffff',
  card: '#ffffff',
  cardBorder: '#e2e8f0',
  inputBg: '#f8fafc',
  text: '#0f172a',
  textSecondary: '#475569',
  textMuted: '#94a3b8',
  primary: '#4f46e5',
  primarySoft: 'rgba(79, 70, 229, 0.1)',
  success: '#059669',
  successSoft: 'rgba(5, 150, 105, 0.12)',
  warning: '#d97706',
  warningSoft: 'rgba(217, 119, 6, 0.12)',
  danger: '#dc2626',
  dangerSoft: 'rgba(220, 38, 38, 0.12)',
  chipBg: '#e2e8f0',
  shadow: '#0f172a',
};

export const CATEGORIES = [
  { id: 'Personal', label: 'Personal', icon: 'person-outline', color: '#38bdf8' },
  { id: 'Study', label: 'Study', icon: 'book-outline', color: '#a855f7' },
  { id: 'Coding', label: 'Coding', icon: 'code-slash-outline', color: '#10b981' },
  { id: 'Health', label: 'Health', icon: 'fitness-outline', color: '#f59e0b' },
];

export const PRIORITIES = {
  high: { id: 'high', label: 'High', color: '#ef4444', rank: 3 },
  medium: { id: 'medium', label: 'Medium', color: '#f59e0b', rank: 2 },
  low: { id: 'low', label: 'Low', color: '#10b981', rank: 1 },
};
