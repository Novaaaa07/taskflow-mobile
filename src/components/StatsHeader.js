import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CATEGORIES } from '../constants/theme';

export default function StatsHeader({
  theme,
  onToggleTheme,
  totalCount,
  completedCount,
  pendingCount,
  overdueCount,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  statusFilter,
  onSelectStatus,
  onClearCompleted,
}) {
  const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <View style={styles.wrapper}>
      {/* Top Bar */}
      <View style={styles.topRow}>
        <View>
          <Text style={[styles.appTitle, { color: theme.text }]}>TaskFlow</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Personal Daily Planner
          </Text>
        </View>

        <TouchableOpacity
          onPress={onToggleTheme}
          style={[
            styles.iconBtn,
            { backgroundColor: theme.card, borderColor: theme.cardBorder },
          ]}
          accessibilityLabel="Toggle dark or light theme"
        >
          <Ionicons
            name={theme.mode === 'dark' ? 'sunny-outline' : 'moon-outline'}
            size={20}
            color={theme.text}
          />
        </TouchableOpacity>
      </View>

      {/* Progress Card */}
      <View
        style={[
          styles.statsCard,
          { backgroundColor: theme.card, borderColor: theme.cardBorder },
        ]}
      >
        <View style={styles.statsTop}>
          <View>
            <Text style={[styles.progressLabel, { color: theme.textSecondary }]}>
              Today&apos;s Progress
            </Text>
            <Text style={[styles.progressMain, { color: theme.text }]}>
              {completedCount} of {totalCount} completed
            </Text>
          </View>
          <View style={[styles.pctBadge, { backgroundColor: theme.primarySoft }]}>
            <Text style={[styles.pctText, { color: theme.primary }]}>{progressPct}%</Text>
          </View>
        </View>

        <View style={[styles.track, { backgroundColor: theme.inputBg }]}>
          <View
            style={[
              styles.fill,
              { backgroundColor: theme.primary, width: `${progressPct}%` },
            ]}
          />
        </View>

        <View style={styles.metaRow}>
          <Text style={[styles.metaText, { color: theme.textSecondary }]}>
            Pending: <Text style={{ color: theme.text, fontWeight: '700' }}>{pendingCount}</Text>
          </Text>
          {overdueCount > 0 ? (
            <Text style={[styles.metaText, { color: theme.danger, fontWeight: '700' }]}>
              {overdueCount} overdue
            </Text>
          ) : null}
          {completedCount > 0 ? (
            <TouchableOpacity onPress={onClearCompleted}>
              <Text style={[styles.clearText, { color: theme.primary }]}>Clear Done</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {/* Search Input */}
      <View
        style={[
          styles.searchBox,
          { backgroundColor: theme.card, borderColor: theme.cardBorder },
        ]}
      >
        <Ionicons name="search-outline" size={18} color={theme.textMuted} />
        <TextInput
          value={searchQuery}
          onChangeText={onSearchChange}
          placeholder="Search tasks or notes..."
          placeholderTextColor={theme.textMuted}
          style={[styles.searchInput, { color: theme.text }]}
        />
        {searchQuery ? (
          <TouchableOpacity onPress={() => onSearchChange('')}>
            <Ionicons name="close-circle" size={18} color={theme.textMuted} />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Status Filter Tabs */}
      <View style={styles.statusRow}>
        {[
          { id: 'all', label: 'All' },
          { id: 'pending', label: 'Pending' },
          { id: 'completed', label: 'Done' },
        ].map((tab) => {
          const active = statusFilter === tab.id;
          return (
            <TouchableOpacity
              key={tab.id}
              onPress={() => onSelectStatus(tab.id)}
              style={[
                styles.statusTab,
                {
                  backgroundColor: active ? theme.primary : theme.card,
                  borderColor: active ? theme.primary : theme.cardBorder,
                },
              ]}
            >
              <Text
                style={[
                  styles.statusTabText,
                  { color: active ? '#ffffff' : theme.textSecondary },
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Category Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsScroll}
      >
        {['All', ...CATEGORIES.map((c) => c.id)].map((cat) => {
          const active = selectedCategory === cat;
          return (
            <TouchableOpacity
              key={cat}
              onPress={() => onSelectCategory(cat)}
              style={[
                styles.catChip,
                {
                  backgroundColor: active ? theme.primarySoft : theme.card,
                  borderColor: active ? theme.primary : theme.cardBorder,
                },
              ]}
            >
              <Text
                style={[
                  styles.catChipText,
                  { color: active ? theme.primary : theme.textSecondary },
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 12,
    marginBottom: 12,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 10,
  },
  statsTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  progressMain: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 2,
  },
  pctBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  pctText: {
    fontSize: 13,
    fontWeight: '800',
  },
  track: {
    height: 8,
    borderRadius: 999,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 999,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12,
  },
  clearText: {
    fontSize: 12,
    fontWeight: '700',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    padding: 0,
  },
  statusRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statusTab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  statusTabText: {
    fontSize: 13,
    fontWeight: '700',
  },
  chipsScroll: {
    gap: 8,
  },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  catChipText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
