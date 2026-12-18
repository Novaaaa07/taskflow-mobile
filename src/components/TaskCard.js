import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CATEGORIES, PRIORITIES } from '../constants/theme';
import { getDueLabel } from '../utils/storage';

export default function TaskCard({ task, theme, onToggle, onEdit, onDelete }) {
  const priorityInfo = PRIORITIES[task.priority] || PRIORITIES.medium;
  const categoryInfo = CATEGORIES.find((c) => c.id === task.category) || CATEGORIES[0];
  const dueInfo = getDueLabel(task.dueDate);

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.card,
          borderColor: theme.cardBorder,
          opacity: task.completed ? 0.72 : 1,
        },
      ]}
    >
      {/* Priority vertical accent */}
      <View style={[styles.accentBar, { backgroundColor: priorityInfo.color }]} />

      <TouchableOpacity
        onPress={() => onToggle(task.id)}
        style={[
          styles.checkbox,
          {
            borderColor: task.completed ? theme.success : theme.textMuted,
            backgroundColor: task.completed ? theme.success : 'transparent',
          },
        ]}
        accessibilityLabel={task.completed ? 'Mark task incomplete' : 'Mark task complete'}
      >
        {task.completed ? <Ionicons name="checkmark" size={16} color="#ffffff" /> : null}
      </TouchableOpacity>

      <TouchableOpacity style={styles.body} onPress={() => onEdit(task)} activeOpacity={0.8}>
        <Text
          style={[
            styles.title,
            {
              color: theme.text,
              textDecorationLine: task.completed ? 'line-through' : 'none',
            },
          ]}
          numberOfLines={2}
        >
          {task.title}
        </Text>

        {task.notes ? (
          <Text style={[styles.notes, { color: theme.textSecondary }]} numberOfLines={2}>
            {task.notes}
          </Text>
        ) : null}

        <View style={styles.tagsRow}>
          <View style={[styles.tag, { backgroundColor: `${categoryInfo.color}20` }]}>
            <Text style={[styles.tagText, { color: categoryInfo.color }]}>
              {categoryInfo.label}
            </Text>
          </View>

          <View style={[styles.tag, { backgroundColor: `${priorityInfo.color}20` }]}>
            <Text style={[styles.tagText, { color: priorityInfo.color }]}>
              {priorityInfo.label}
            </Text>
          </View>

          {dueInfo ? (
            <View
              style={[
                styles.tag,
                {
                  backgroundColor:
                    dueInfo.isOverdue && !task.completed
                      ? theme.dangerSoft
                      : theme.inputBg,
                },
              ]}
            >
              <Text
                style={[
                  styles.tagText,
                  {
                    color:
                      dueInfo.isOverdue && !task.completed
                        ? theme.danger
                        : theme.textSecondary,
                  },
                ]}
              >
                {dueInfo.text}
                {task.reminderTime ? ` · ${task.reminderTime}` : ''}
              </Text>
            </View>
          ) : task.reminderTime ? (
            <View style={[styles.tag, { backgroundColor: theme.inputBg }]}>
              <Text style={[styles.tagText, { color: theme.textSecondary }]}>
                {task.reminderTime}
              </Text>
            </View>
          ) : null}
        </View>
      </TouchableOpacity>

      <View style={styles.actions}>
        <TouchableOpacity
          onPress={() => onEdit(task)}
          style={styles.actionBtn}
          accessibilityLabel="Edit task"
        >
          <Ionicons name="create-outline" size={18} color={theme.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onDelete(task.id)}
          style={styles.actionBtn}
          accessibilityLabel="Delete task"
        >
          <Ionicons name="trash-outline" size={18} color={theme.danger} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 12,
    paddingRight: 10,
    paddingLeft: 14,
    marginBottom: 10,
    overflow: 'hidden',
    position: 'relative',
    gap: 10,
  },
  accentBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 7,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  body: {
    flex: 1,
    gap: 5,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 20,
  },
  notes: {
    fontSize: 13,
    lineHeight: 18,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 2,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '700',
  },
  actions: {
    flexDirection: 'column',
    gap: 8,
    alignItems: 'center',
  },
  actionBtn: {
    padding: 4,
  },
});
