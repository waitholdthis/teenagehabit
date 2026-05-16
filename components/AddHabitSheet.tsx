import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../constants/theme';
import type { Habit } from '../constants/habits';
import type { Difficulty } from '../constants/missions';

type IconName =
  | 'walk-outline' | 'barbell-outline' | 'bicycle-outline'
  | 'book-outline' | 'create-outline' | 'water-outline'
  | 'leaf-outline' | 'moon-outline' | 'musical-notes-outline'
  | 'cafe-outline' | 'heart-outline' | 'code-slash-outline'
  | 'camera-outline' | 'brush-outline' | 'football-outline';

const ICONS: IconName[] = [
  'walk-outline', 'barbell-outline', 'bicycle-outline',
  'book-outline', 'create-outline', 'water-outline',
  'leaf-outline', 'moon-outline', 'musical-notes-outline',
  'cafe-outline', 'heart-outline', 'code-slash-outline',
  'camera-outline', 'brush-outline', 'football-outline',
];

const PALETTE = [
  '#EF4444', '#FB923C', '#FBBF24', '#10B981',
  '#3B82F6', '#8B5CF6', '#EC4899', '#0EA5E9',
];

const DIFFICULTIES: { key: Difficulty; label: string }[] = [
  { key: 'quick-win', label: 'Quick Win' },
  { key: 'standard', label: 'Standard'  },
  { key: 'boss',     label: 'Boss'      },
];

type HabitDraft = Omit<Habit, 'id' | 'streak' | 'completed' | 'pillar'>;

interface Props {
  visible: boolean;
  onClose: () => void;
  onAdd: (draft: HabitDraft) => void;
}

export default function AddHabitSheet({ visible, onClose, onAdd }: Props) {
  const [name, setName]           = useState('');
  const [icon, setIcon]           = useState<IconName>('walk-outline');
  const [color, setColor]         = useState(PALETTE[4]);
  const [time, setTime]           = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>('standard');

  const translateY = useSharedValue(900);

  useEffect(() => {
    translateY.value = visible
      ? withSpring(0,   { damping: 22, stiffness: 180 })
      : withSpring(900, { damping: 20, stiffness: 200 });
  }, [visible]);

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const reset = () => {
    setName(''); setIcon('walk-outline'); setColor(PALETTE[4]);
    setTime(''); setDifficulty('standard');
  };

  const handleAdd = () => {
    if (!name.trim()) return;
    onAdd({ name: name.trim(), icon, color, time: time.trim() || 'Any time', difficulty });
    reset();
    onClose();
  };

  const handleClose = () => { reset(); onClose(); };

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={handleClose}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.overlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={handleClose} />

          <Animated.View style={[styles.sheet, sheetStyle]}>
            <View style={styles.handle} />

            <View style={styles.header}>
              <Text style={styles.headerTitle}>New Habit</Text>
              <Pressable
                onPress={handleClose}
                style={styles.closeBtn}
                accessibilityRole="button"
                accessibilityLabel="Close"
              >
                <Ionicons name="close" size={20} color={colors.foreground + '60'} />
              </Pressable>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.content}
              keyboardShouldPersistTaps="handled"
            >
              {/* Name */}
              <Text style={styles.label}>Habit name</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Morning run"
                placeholderTextColor={colors.foreground + '30'}
                value={name}
                onChangeText={setName}
                maxLength={40}
                returnKeyType="done"
              />

              {/* Time */}
              <Text style={styles.label}>Time</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. 7:00 AM"
                placeholderTextColor={colors.foreground + '30'}
                value={time}
                onChangeText={setTime}
                maxLength={20}
                returnKeyType="done"
              />

              {/* Icon */}
              <Text style={styles.label}>Icon</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.iconRow}
              >
                {ICONS.map((ic) => {
                  const active = icon === ic;
                  return (
                    <Pressable
                      key={ic}
                      style={[
                        styles.iconBtn,
                        active && { backgroundColor: color + '20', borderColor: color },
                      ]}
                      onPress={() => setIcon(ic)}
                      accessibilityRole="button"
                      accessibilityLabel={ic}
                      accessibilityState={{ selected: active }}
                    >
                      <Ionicons
                        name={ic as any}
                        size={22}
                        color={active ? color : colors.foreground + '45'}
                      />
                    </Pressable>
                  );
                })}
              </ScrollView>

              {/* Color */}
              <Text style={styles.label}>Color</Text>
              <View style={styles.colorRow}>
                {PALETTE.map((c) => (
                  <Pressable
                    key={c}
                    style={[styles.swatch, { backgroundColor: c }, color === c && styles.swatchActive]}
                    onPress={() => setColor(c)}
                    accessibilityRole="button"
                    accessibilityLabel={`Color ${c}`}
                    accessibilityState={{ selected: color === c }}
                  >
                    {color === c && <Ionicons name="checkmark" size={14} color="#fff" />}
                  </Pressable>
                ))}
              </View>

              {/* Difficulty */}
              <Text style={styles.label}>Difficulty</Text>
              <View style={styles.diffRow}>
                {DIFFICULTIES.map((d) => {
                  const active = difficulty === d.key;
                  return (
                    <Pressable
                      key={d.key}
                      style={[styles.diffBtn, active && styles.diffBtnActive]}
                      onPress={() => setDifficulty(d.key)}
                      accessibilityRole="button"
                      accessibilityState={{ selected: active }}
                    >
                      <Text style={[styles.diffBtnText, active && styles.diffBtnTextActive]}>
                        {d.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <Pressable
                style={[styles.addBtn, !name.trim() && styles.addBtnDisabled]}
                onPress={handleAdd}
                disabled={!name.trim()}
                accessibilityRole="button"
                accessibilityLabel="Add habit"
              >
                <Text style={styles.addBtnText}>Add Habit</Text>
              </Pressable>
            </ScrollView>
          </Animated.View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.card,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    maxHeight: '90%',
    paddingBottom: spacing.xxl,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    alignSelf: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontFamily: 'Nunito-ExtraBold',
    fontSize: 18,
    color: colors.foreground,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  label: {
    fontFamily: 'DMSans-Medium',
    fontSize: 12,
    color: colors.foreground + '55',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
    marginTop: spacing.lg,
  },
  input: {
    backgroundColor: colors.muted,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 4,
    fontFamily: 'DMSans-Regular',
    fontSize: 15,
    color: colors.foreground,
  },
  iconRow: {
    gap: spacing.sm,
    paddingVertical: 2,
  },
  iconBtn: {
    width: 50,
    height: 50,
    borderRadius: radius.md,
    backgroundColor: colors.muted,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  swatch: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  swatchActive: {
    borderWidth: 2.5,
    borderColor: colors.foreground,
  },
  diffRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  diffBtn: {
    flex: 1,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.muted,
    alignItems: 'center',
  },
  diffBtnActive: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  diffBtnText: {
    fontFamily: 'DMSans-Medium',
    fontSize: 12,
    color: colors.foreground + '55',
  },
  diffBtnTextActive: {
    color: colors.secondary,
  },
  addBtn: {
    marginTop: spacing.xl,
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  addBtnDisabled: {
    opacity: 0.4,
  },
  addBtnText: {
    fontFamily: 'Nunito-ExtraBold',
    fontSize: 16,
    color: colors.white,
  },
});
