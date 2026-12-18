import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { DARK_THEME, LIGHT_THEME, PRIORITIES } from './src/constants/theme';
import {
  getRelativeDateStr,
  loadTasks,
  loadThemeMode,
  saveTasks,
  saveThemeMode,
} from './src/utils/storage';
import StatsHeader from './src/components/StatsHeader';
import TaskCard from './src/components/TaskCard';
import TaskModal from './src/components/TaskModal';

function triggerHaptic(type = 'light') {
  if (Platform.OS === 'web') return;
  if (type === 'success') {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  } else {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  }
}

function TaskFlowScreen() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [themeMode, setThemeMode] = useState('dark');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [statusFilter, setStatusFilter] = useState('all');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [lastDeleted, setLastDeleted] = useState(null);

  const theme = themeMode === 'dark' ? DARK_THEME : LIGHT_THEME;

  useEffect(() => {
    let active = true;
    (async () => {
      const [storedTasks, storedMode] = await Promise.all([loadTasks(), loadThemeMode()]);
      if (!active) return;
      setTasks(storedTasks);
      setThemeMode(storedMode);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  const persistTasks = (nextTasks) => {
    setTasks(nextTasks);
    saveTasks(nextTasks);
  };

  const handleToggleTheme = () => {
    const next = themeMode === 'dark' ? 'light' : 'dark';
    setThemeMode(next);
    saveThemeMode(next);
  };

  const handleToggleTask = (id) => {
    triggerHaptic('success');
    const next = tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
    persistTasks(next);
  };

  const handleDeleteTask = (id) => {
    triggerHaptic('light');
    const target = tasks.find((t) => t.id === id);
    if (!target) return;
    setLastDeleted(target);
    persistTasks(tasks.filter((t) => t.id !== id));
  };

  const handleUndoDelete = () => {
    if (!lastDeleted) return;
    triggerHaptic('light');
    persistTasks([lastDeleted, ...tasks]);
    setLastDeleted(null);
  };

  const handleClearCompleted = () => {
    triggerHaptic('light');
    setLastDeleted(null);
    persistTasks(tasks.filter((t) => !t.completed));
  };

  const handleSaveTask = (data) => {
    triggerHaptic('success');
    if (data.id) {
      const next = tasks.map((t) => (t.id === data.id ? { ...t, ...data } : t));
      persistTasks(next);
    } else {
      const newTask = {
        ...data,
        id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        completed: false,
        createdAt: Date.now(),
      };
      persistTasks([newTask, ...tasks]);
    }
    setModalVisible(false);
    setEditingTask(null);
  };

  const today = getRelativeDateStr(0);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;
    const overdue = tasks.filter((t) => !t.completed && t.dueDate && t.dueDate < today).length;
    return { total, completed, pending, overdue };
  }, [tasks, today]);

  const visibleTasks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tasks
      .filter((t) => {
        if (selectedCategory !== 'All' && t.category !== selectedCategory) return false;
        if (statusFilter === 'pending' && t.completed) return false;
        if (statusFilter === 'completed' && !t.completed) return false;
        if (q) {
          const matchesTitle = t.title?.toLowerCase().includes(q);
          const matchesNotes = t.notes?.toLowerCase().includes(q);
          if (!matchesTitle && !matchesNotes) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        if (a.dueDate && b.dueDate && a.dueDate !== b.dueDate) {
          return a.dueDate < b.dueDate ? -1 : 1;
        }
        if (Boolean(a.dueDate) !== Boolean(b.dueDate)) return a.dueDate ? -1 : 1;
        const rankA = PRIORITIES[a.priority]?.rank || 1;
        const rankB = PRIORITIES[b.priority]?.rank || 1;
        if (rankA !== rankB) return rankB - rankA;
        return (b.createdAt || 0) - (a.createdAt || 0);
      });
  }, [tasks, selectedCategory, statusFilter, searchQuery]);

  if (loading) {
    return (
      <SafeAreaView style={[styles.center, { backgroundColor: theme.bg }]}>
        <ActivityIndicator size="large" color={theme.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]} edges={['top', 'left', 'right']}>
      <StatusBar style={theme.mode === 'dark' ? 'light' : 'dark'} />

      <View style={styles.container}>
        <FlatList
          data={visibleTasks}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <StatsHeader
              theme={theme}
              onToggleTheme={handleToggleTheme}
              totalCount={stats.total}
              completedCount={stats.completed}
              pendingCount={stats.pending}
              overdueCount={stats.overdue}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              statusFilter={statusFilter}
              onSelectStatus={setStatusFilter}
              onClearCompleted={handleClearCompleted}
            />
          }
          renderItem={({ item }) => (
            <TaskCard
              task={item}
              theme={theme}
              onToggle={handleToggleTask}
              onEdit={(task) => {
                setEditingTask(task);
                setModalVisible(true);
              }}
              onDelete={handleDeleteTask}
            />
          )}
          ListEmptyComponent={
            <View
              style={[
                styles.emptyBox,
                { backgroundColor: theme.card, borderColor: theme.cardBorder },
              ]}
            >
              <Ionicons name="checkmark-done-circle-outline" size={42} color={theme.primary} />
              <Text style={[styles.emptyTitle, { color: theme.text }]}>No matching tasks</Text>
              <Text style={[styles.emptySub, { color: theme.textSecondary }]}>
                Tap the + button below to add your next task.
              </Text>
            </View>
          }
        />

        {lastDeleted ? (
          <View
            style={[
              styles.undoBar,
              { backgroundColor: theme.surface, borderColor: theme.cardBorder },
            ]}
          >
            <Text style={[styles.undoText, { color: theme.text }]} numberOfLines={1}>
              Deleted &quot;{lastDeleted.title}&quot;
            </Text>
            <TouchableOpacity onPress={handleUndoDelete}>
              <Text style={[styles.undoAction, { color: theme.primary }]}>UNDO</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        <TouchableOpacity
          onPress={() => {
            setEditingTask(null);
            setModalVisible(true);
          }}
          style={[styles.fab, { backgroundColor: theme.primary, shadowColor: theme.shadow }]}
          accessibilityLabel="Add new task"
        >
          <Ionicons name="add" size={28} color="#ffffff" />
        </TouchableOpacity>
      </View>

      <TaskModal
        visible={modalVisible}
        theme={theme}
        editingTask={editingTask}
        onClose={() => {
          setModalVisible(false);
          setEditingTask(null);
        }}
        onSave={handleSaveTask}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <TaskFlowScreen />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    position: 'relative',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 110,
  },
  emptyBox: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 28,
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  emptySub: {
    fontSize: 13,
    textAlign: 'center',
  },
  undoBar: {
    position: 'absolute',
    left: 16,
    right: 84,
    bottom: 24,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  undoText: {
    flex: 1,
    fontSize: 13,
  },
  undoAction: {
    fontSize: 13,
    fontWeight: '800',
  },
  fab: {
    position: 'absolute',
    right: 18,
    bottom: 22,
    width: 58,
    height: 58,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
});
