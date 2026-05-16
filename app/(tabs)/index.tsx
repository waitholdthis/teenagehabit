import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../../constants/theme';
import { INITIAL_HABITS, type Habit, type Pillar } from '../../constants/habits';
import { getIdentityCopy } from '../../constants/ember';
import ProgressRing from '../../components/ProgressRing';
import HabitCard from '../../components/HabitCard';
import StreakBadge from '../../components/StreakBadge';
import MoodCheckIn from '../../components/MoodCheckIn';
import StressKit from '../../components/StressKit';
import AddHabitSheet from '../../components/AddHabitSheet';

const STREAK_DAYS = 12;

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning, Parker!';
  if (h < 17) return 'Hey, Parker!';
  return 'Good evening, Parker!';
}

export default function TodayScreen() {
  const [habits, setHabits] = useState<Habit[]>(INITIAL_HABITS);
  const [mood, setMood] = useState<number | null>(null);
  const [showMoodCheckIn, setShowMoodCheckIn] = useState(true);
  const [showStressKit, setShowStressKit] = useState(false);
  const [showAddHabit, setShowAddHabit] = useState(false);

  const completed = habits.filter((h) => h.completed).length;
  const total = habits.length;
  const progress = total > 0 ? completed / total : 0;

  const today = new Date();
  const dayName = today.toLocaleDateString('en-US', { weekday: 'long' });
  const dateStr = today.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

  const identityCopy = getIdentityCopy(STREAK_DAYS, mood, progress);

  const addHabit = (draft: Omit<Habit, 'id' | 'streak' | 'completed' | 'pillar'>) => {
    setHabits((prev) => [
      ...prev,
      { ...draft, id: Date.now().toString(), streak: 0, completed: false, pillar: 'health' as Pillar },
    ]);
  };

  const toggleHabit = (id: string) => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, completed: !h.completed } : h))
    );
  };

  const handleMoodComplete = (score: number, _tag: string | null) => {
    setMood(score);
    setShowMoodCheckIn(false);
    // Low mood — suppress non-critical nudges (logged for future notification engine)
  };

  const handleMoodSkip = () => {
    setShowMoodCheckIn(false);
  };

  // Mood-aware greeting suffix
  const moodSuffix =
    mood === null ? '' :
    mood <= 3    ? ' Take it easy today.' :
    mood >= 8    ? ' Big energy.' :
    '';

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* ── Header ── */}
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.greeting}>{getGreeting()}</Text>
            <Text style={styles.date}>
              {dayName}, {dateStr}
              {moodSuffix ? (
                <Text style={styles.moodSuffix}>{moodSuffix}</Text>
              ) : null}
            </Text>
          </View>

          <View style={styles.headerActions}>
            {/* Stress First Aid trigger */}
            <Pressable
              style={styles.firstAidBtn}
              onPress={() => setShowStressKit(true)}
              accessibilityRole="button"
              accessibilityLabel="Open stress first aid kit"
            >
              <Ionicons name="heart-outline" size={18} color={colors.destructive} />
            </Pressable>

            <Pressable
              style={styles.avatar}
              accessibilityRole="button"
              accessibilityLabel="Open profile"
            >
              <Text style={styles.avatarText}>P</Text>
            </Pressable>
          </View>
        </View>

        {/* ── Hero card ── */}
        <View style={styles.hero}>
          <View style={styles.blob} />

          <View style={styles.heroLeft}>
            {/* Ember streak badge */}
            <StreakBadge streak={STREAK_DAYS} />

            <Text style={styles.completionLine}>
              {completed} of {total} habits
            </Text>
            <Text style={styles.identityCopy}>{identityCopy}</Text>
          </View>

          <ProgressRing
            progress={progress}
            size={116}
            strokeWidth={11}
            completed={completed}
            total={total}
          />
        </View>

        {/* ── Mood indicator (after check-in) ── */}
        {mood !== null && (
          <View style={[styles.moodBar, { backgroundColor: mood <= 3 ? 'rgba(96,165,250,0.10)' : mood >= 8 ? 'rgba(16,185,129,0.10)' : 'rgba(251,191,36,0.10)' }]}>
            <Ionicons
              name={mood <= 3 ? 'cloud-outline' : mood <= 6 ? 'partly-sunny-outline' : 'sunny-outline'}
              size={15}
              color={mood <= 3 ? '#60A5FA' : mood <= 6 ? '#FBBF24' : '#34D399'}
            />
            <Text style={[styles.moodBarText, { color: mood <= 3 ? '#60A5FA' : mood <= 6 ? '#FBBF24' : '#34D399' }]}>
              {mood <= 3 ? 'Low day mode — reminders are quieter today.'
                : mood >= 8 ? 'High energy — good day to push hard.'
                : 'Solid vibe. Keep it going.'}
            </Text>
          </View>
        )}

        {/* ── Section header ── */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Today's Habits</Text>
          <Text style={styles.sectionCount}>{completed}/{total}</Text>
        </View>

        {/* ── Habit list ── */}
        {habits.map((habit) => (
          <HabitCard
            key={habit.id}
            habit={habit}
            onToggle={() => toggleHabit(habit.id)}
          />
        ))}
      </ScrollView>

      {/* ── FAB ── */}
      <Pressable
        style={styles.fab}
        onPress={() => setShowAddHabit(true)}
        accessibilityRole="button"
        accessibilityLabel="Add new habit"
      >
        <Ionicons name="add" size={28} color={colors.white} />
      </Pressable>

      {/* ── Modals ── */}
      <MoodCheckIn
        visible={showMoodCheckIn}
        onComplete={handleMoodComplete}
        onSkip={handleMoodSkip}
      />
      <StressKit
        visible={showStressKit}
        onClose={() => setShowStressKit(false)}
      />
      <AddHabitSheet
        visible={showAddHabit}
        onClose={() => setShowAddHabit(false)}
        onAdd={addHabit}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xxl,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: spacing.md,
    marginBottom: spacing.lg,
  },
  headerText: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  greeting: {
    fontFamily: 'Nunito-ExtraBold',
    fontSize: 22,
    color: colors.foreground,
    marginBottom: 2,
  },
  date: {
    fontFamily: 'DMSans-Regular',
    fontSize: 14,
    color: colors.foreground + '70',
  },
  moodSuffix: {
    fontFamily: 'DMSans-Medium',
    color: colors.foreground + '55',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  firstAidBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(239,68,68,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  avatarText: {
    fontFamily: 'Nunito-Black',
    fontSize: 18,
    color: colors.white,
  },

  // Hero card
  hero: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 8,
  },
  blob: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.primaryLight,
    opacity: 0.6,
  },
  heroLeft: {
    flex: 1,
    paddingRight: spacing.md,
    gap: spacing.xs,
  },
  completionLine: {
    fontFamily: 'Nunito-Bold',
    fontSize: 17,
    color: colors.foreground,
    marginTop: spacing.xs,
  },
  identityCopy: {
    fontFamily: 'DMSans-Medium',
    fontSize: 13,
    color: colors.accent,
  },

  // Mood bar
  moodBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    marginBottom: spacing.md,
  },
  moodBarText: {
    fontFamily: 'DMSans-Medium',
    fontSize: 13,
    flex: 1,
  },

  // FAB
  fab: {
    position: 'absolute',
    bottom: spacing.lg,
    right: spacing.md,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 10,
  },

  // Section header
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontFamily: 'Nunito-ExtraBold',
    fontSize: 18,
    color: colors.foreground,
  },
  sectionCount: {
    fontFamily: 'DMSans-Medium',
    fontSize: 14,
    color: colors.foreground + '55',
  },
});
