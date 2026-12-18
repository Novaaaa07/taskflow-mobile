import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CATEGORIES, PRIORITIES } from '../constants/theme';
import { getRelativeDateStr } from '../utils/storage';

const QUICK_REMINDERS = ['', '09:00 AM', '02:00 PM', '06:00 PM', '09:00 PM'];

export default function TaskModal({ visible, theme, editingTask, onClose, onSave }) {
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [category, setCategory] = useState('Personal');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [reminderTime, setReminderTime] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title || '');
      setNotes(editingTask.notes || '');
      setCategory(editingTask.category || 'Personal');
      setPriority(editingTask.priority || 'medium');
      setDueDate(editingTask.dueDate || '');
      setReminderTime(editingTask.reminderTime || '');
    } else {
      setTitle('');
      setNotes('');
      setCategory('Personal');
      setPriority('medium');
      setDueDate(getRelativeDateStr(0));
      setReminderTime('');
    }
    setError('');
  }, [editingTask, visible]);

  const handleSubmit = () => {
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setError('Please enter a task title.');
      return;
    }

    const cleanDate = dueDate.trim();
    if (cleanDate && !/^\d{4}-\d{2}-\d{2}$/.test(cleanDate)) {
      setError('Use YYYY-MM-DD format for due date or pick a quick preset.');
      return;
    }

    onSave({
      id: editingTask?.id,
      title: cleanTitle,
      notes: notes.trim(),
      category,
      priority,
      dueDate: cleanDate,
      reminderTime: reminderTime.trim(),
    });
  };

  const today = getRelativeDateStr(0);
  const tomorrow = getRelativeDateStr(1);
  const nextWeek = getRelativeDateStr(7);

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}
      >
        <View style={[styles.sheet, { backgroundColor: theme.surface, borderColor: theme.cardBorder }]}>
          <View style={styles.sheetHeader}>
            <Text style={[styles.sheetTitle, { color: theme.text }]}>
              {editingTask ? 'Edit Task' : 'New Task'}
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color={theme.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.formBody}>
            {error ? (
              <View style={[styles.errorBox, { backgroundColor: theme.dangerSoft }]}>
                <Text style={[styles.errorText, { color: theme.danger }]}>{error}</Text>
              </View>
            ) : null}

            <Text style={[styles.label, { color: theme.textSecondary }]}>Title *</Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="e.g. Finish C++ LRU Cache implementation"
              placeholderTextColor={theme.textMuted}
              style={[
                styles.input,
                { backgroundColor: theme.inputBg, borderColor: theme.cardBorder, color: theme.text },
              ]}
            />

            <Text style={[styles.label, { color: theme.textSecondary }]}>Notes</Text>
            <TextInput
              value={notes}
              onChangeText={setNotes}
              placeholder="Optional details or checklist..."
              placeholderTextColor={theme.textMuted}
              multiline
              numberOfLines={3}
              style={[
                styles.input,
                styles.textArea,
                { backgroundColor: theme.inputBg, borderColor: theme.cardBorder, color: theme.text },
              ]}
            />

            <Text style={[styles.label, { color: theme.textSecondary }]}>Category</Text>
            <View style={styles.optionsWrap}>
              {CATEGORIES.map((cat) => {
                const active = category === cat.id;
                return (
                  <TouchableOpacity
                    key={cat.id}
                    onPress={() => setCategory(cat.id)}
                    style={[
                      styles.optionPill,
                      {
                        backgroundColor: active ? `${cat.color}25` : theme.inputBg,
                        borderColor: active ? cat.color : theme.cardBorder,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        { color: active ? cat.color : theme.textSecondary },
                      ]}
                    >
                      {cat.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={[styles.label, { color: theme.textSecondary }]}>Priority</Text>
            <View style={styles.optionsWrap}>
              {Object.values(PRIORITIES).map((p) => {
                const active = priority === p.id;
                return (
                  <TouchableOpacity
                    key={p.id}
                    onPress={() => setPriority(p.id)}
                    style={[
                      styles.optionPill,
                      {
                        backgroundColor: active ? `${p.color}25` : theme.inputBg,
                        borderColor: active ? p.color : theme.cardBorder,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        { color: active ? p.color : theme.textSecondary },
                      ]}
                    >
                      {p.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={[styles.label, { color: theme.textSecondary }]}>Due Date</Text>
            <View style={styles.optionsWrap}>
              {[
                { label: 'Today', value: today },
                { label: 'Tomorrow', value: tomorrow },
                { label: '+7 Days', value: nextWeek },
                { label: 'None', value: '' },
              ].map((preset) => {
                const active = dueDate === preset.value;
                return (
                  <TouchableOpacity
                    key={preset.label}
                    onPress={() => setDueDate(preset.value)}
                    style={[
                      styles.optionPill,
                      {
                        backgroundColor: active ? theme.primarySoft : theme.inputBg,
                        borderColor: active ? theme.primary : theme.cardBorder,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        { color: active ? theme.primary : theme.textSecondary },
                      ]}
                    >
                      {preset.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            <TextInput
              value={dueDate}
              onChangeText={setDueDate}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={theme.textMuted}
              style={[
                styles.input,
                { backgroundColor: theme.inputBg, borderColor: theme.cardBorder, color: theme.text },
              ]}
            />

            <Text style={[styles.label, { color: theme.textSecondary }]}>Reminder Time Tag</Text>
            <View style={styles.optionsWrap}>
              {QUICK_REMINDERS.map((slot) => {
                const active = reminderTime === slot;
                return (
                  <TouchableOpacity
                    key={slot || 'none'}
                    onPress={() => setReminderTime(slot)}
                    style={[
                      styles.optionPill,
                      {
                        backgroundColor: active ? theme.primarySoft : theme.inputBg,
                        borderColor: active ? theme.primary : theme.cardBorder,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        { color: active ? theme.primary : theme.textSecondary },
                      ]}
                    >
                      {slot || 'No time'}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity
              onPress={handleSubmit}
              style={[styles.saveBtn, { backgroundColor: theme.primary }]}
            >
              <Text style={styles.saveBtnText}>
                {editingTask ? 'Save Changes' : 'Add Task'}
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(2, 6, 23, 0.65)',
  },
  sheet: {
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    borderTopWidth: 1,
    maxHeight: '90%',
    padding: 18,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  formBody: {
    gap: 10,
    paddingBottom: 24,
  },
  errorBox: {
    padding: 10,
    borderRadius: 10,
  },
  errorText: {
    fontSize: 13,
    fontWeight: '600',
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  textArea: {
    minHeight: 74,
    textAlignVertical: 'top',
  },
  optionsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionPill: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  optionText: {
    fontSize: 12,
    fontWeight: '700',
  },
  saveBtn: {
    marginTop: 12,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  saveBtnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '800',
  },
});
