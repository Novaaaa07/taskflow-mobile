import AsyncStorage from '@react-native-async-storage/async-storage';

const TASKS_KEY = '@taskflow_tasks_v1';
const THEME_KEY = '@taskflow_theme_v1';

export function formatIsoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getRelativeDateStr(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return formatIsoDate(d);
}

export function getStarterTasks() {
  const today = getRelativeDateStr(0);
  const tomorrow = getRelativeDateStr(1);

  return [
    {
      id: 'starter-1',
      title: 'Solve 2 DSA array/tree problems in C++',
      notes: 'Focus on sliding window and recursion time complexity.',
      category: 'Coding',
      priority: 'high',
      dueDate: today,
      reminderTime: '08:00 PM',
      completed: false,
      createdAt: Date.now() - 30000,
    },
    {
      id: 'starter-2',
      title: 'Start Microsoft Applied Skills AI module',
      notes: 'Complete lab learning path on learn.microsoft.com.',
      category: 'Study',
      priority: 'medium',
      dueDate: tomorrow,
      reminderTime: '10:00 AM',
      completed: false,
      createdAt: Date.now() - 20000,
    },
    {
      id: 'starter-3',
      title: '30-minute evening walk & hydration check',
      notes: 'Stay consistent daily.',
      category: 'Health',
      priority: 'low',
      dueDate: today,
      reminderTime: '06:30 PM',
      completed: true,
      createdAt: Date.now() - 10000,
    },
  ];
}

export async function loadTasks() {
  try {
    const raw = await AsyncStorage.getItem(TASKS_KEY);
    if (raw === null) {
      const starters = getStarterTasks();
      await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(starters));
      return starters;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.warn('Failed to load tasks:', err);
    return [];
  }
}

export async function saveTasks(tasks) {
  try {
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  } catch (err) {
    console.warn('Failed to save tasks:', err);
  }
}

export async function loadThemeMode() {
  try {
    const mode = await AsyncStorage.getItem(THEME_KEY);
    return mode === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export async function saveThemeMode(mode) {
  try {
    await AsyncStorage.setItem(THEME_KEY, mode);
  } catch {
    // ignore storage errors
  }
}

export function getDueLabel(dueDate) {
  if (!dueDate) return null;
  const today = getRelativeDateStr(0);
  const tomorrow = getRelativeDateStr(1);
  if (dueDate === today) return { text: 'Today', isOverdue: false, isToday: true };
  if (dueDate === tomorrow) return { text: 'Tomorrow', isOverdue: false, isToday: false };
  if (dueDate < today) return { text: `Overdue (${dueDate})`, isOverdue: true, isToday: false };
  return { text: dueDate, isOverdue: false, isToday: false };
}
