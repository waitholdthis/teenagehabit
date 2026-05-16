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
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../../constants/theme';
import { MISSIONS, getDueLabel, type Mission, type Difficulty } from '../../constants/missions';

type Filter = 'all' | 'boss' | 'quick-win';

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all',       label: 'All'       },
  { key: 'boss',      label: 'Boss Level' },
  { key: 'quick-win', label: 'Quick Win'  },
];

const DIFF_CONFIG: Record<Difficulty, { label: string; icon: 'star' | 'flash' | 'remove-outline'; color: string; bg: string }> = {
  'boss':      { label: 'Boss',     icon: 'star',           color: '#FBBF24', bg: 'rgba(251,191,36,0.12)'  },
  'quick-win': { label: 'Quick Win', icon: 'flash',          color: '#34D399', bg: 'rgba(52,211,153,0.12)'  },
  'standard':  { label: 'Standard', icon: 'remove-outline',  color: '#94A3B8', bg: 'rgba(148,163,184,0.10)' },
};

function MissionCard({ mission, onToggle }: { mission: Mission; onToggle: () => void }) {
  const scale = useSharedValue(1);
  const cardStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handlePress = () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    scale.value = withSpring(0.97, { damping: 15, stiffness: 300 }, () => {
      scale.value = withSpring(1, { damping: 12, stiffness: 200 });
    });
    onToggle();
  };

  const due = getDueLabel(mission.dueDate);
  const diff = DIFF_CONFIG[mission.difficulty];

  return (
    <Animated.View style={[styles.missionCard, cardStyle, mission.completed && styles.missionDone]}>
      {/* Subject left bar */}
      <View style={[styles.subjectBar, { backgroundColor: mission.subjectColor }]} />

      <View style={styles.missionBody}>
        <View style={styles.missionTop}>
          <Text
            style={[styles.missionName, mission.completed && styles.missionNameDone]}
            numberOfLines={2}
          >
            {mission.name}
          </Text>
          <Pressable
            onPress={handlePress}
            style={[styles.missionCheck, mission.completed && styles.missionCheckDone]}
            accessibilityRole="button"
            accessibilityLabel={`${mission.name}, ${mission.completed ? 'completed' : 'incomplete'}`}
            accessibilityState={{ checked: mission.completed }}
          >
            {mission.completed
              ? <Ionicons name="checkmark" size={16} color={colors.white} />
              : <View style={styles.checkEmpty} />
            }
          </Pressable>
        </View>

        <View style={styles.missionMeta}>
          {/* Subject */}
          <View style={[styles.subjectPill, { backgroundColor: mission.subjectColor + '18' }]}>
            <Text style={[styles.subjectText, { color: mission.subjectColor }]}>
              {mission.subject}
            </Text>
          </View>

          {/* Difficulty */}
          <View style={[styles.diffPill, { backgroundColor: diff.bg }]}>
            <Ionicons name={diff.icon} size={10} color={diff.color} />
            <Text style={[styles.diffText, { color: diff.color }]}>{diff.label}</Text>
          </View>

          {/* Due date */}
          <View style={[styles.duePill, due.urgent && styles.duePillUrgent]}>
            <Ionicons
              name="calendar-outline"
              size={10}
              color={due.urgent ? colors.destructive : colors.foreground + '55'}
            />
            <Text style={[styles.dueText, due.urgent && styles.dueTextUrgent]}>
              {due.text}
            </Text>
          </View>
        </View>
      </View>
    </Animated.View>
  );
}

export default function HabitsScreen() {
  const [missions, setMissions] = useState<Mission[]>(MISSIONS);
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = missions.filter(
    (m) => filter === 'all' || m.difficulty === filter
  );

  const pending = missions.filter((m) => !m.completed).length;

  const toggleMission = (id: string) => {
    setMissions((prev) =>
      prev.map((m) => (m.id === id ? { ...m, completed: !m.completed } : m))
    );
  };

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Mission Board</Text>
            <Text style={styles.subtitle}>
              {pending === 0 ? 'All clear.' : `${pending} mission${pending > 1 ? 's' : ''} remaining`}
            </Text>
          </View>
          <View style={styles.missionCountBadge}>
            <Text style={styles.missionCountText}>{pending}</Text>
          </View>
        </View>

        {/* Filter pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterRow}
        >
          {FILTERS.map((f) => (
            <Pressable
              key={f.key}
              style={[styles.filterPill, filter === f.key && styles.filterPillActive]}
              onPress={() => setFilter(f.key)}
              accessibilityRole="button"
              accessibilityState={{ selected: filter === f.key }}
            >
              <Text style={[styles.filterText, filter === f.key && styles.filterTextActive]}>
                {f.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Mission list */}
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="checkmark-circle-outline" size={48} color={colors.border} />
            <Text style={styles.emptyText}>Nothing here. Nice work.</Text>
          </View>
        ) : (
          filtered.map((mission) => (
            <MissionCard
              key={mission.id}
              mission={mission}
              onToggle={() => toggleMission(mission.id)}
            />
          ))
        )}
      </ScrollView>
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
    marginBottom: spacing.md,
  },
  title: {
    fontFamily: 'Nunito-Black',
    fontSize: 26,
    color: colors.foreground,
    marginBottom: 2,
  },
  subtitle: {
    fontFamily: 'DMSans-Regular',
    fontSize: 14,
    color: colors.foreground + '65',
  },
  missionCountBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  missionCountText: {
    fontFamily: 'Nunito-Black',
    fontSize: 18,
    color: colors.white,
  },

  // Filters
  filterScroll: {
    marginBottom: spacing.md,
  },
  filterRow: {
    gap: spacing.sm,
    paddingRight: spacing.md,
  },
  filterPill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.blob,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  filterPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterText: {
    fontFamily: 'DMSans-Medium',
    fontSize: 13,
    color: colors.foreground + '70',
  },
  filterTextActive: {
    color: colors.white,
  },

  // Mission card
  missionCard: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    marginBottom: spacing.sm + 4,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 14,
    elevation: 4,
  },
  missionDone: {
    opacity: 0.65,
  },
  subjectBar: {
    width: 5,
  },
  missionBody: {
    flex: 1,
    padding: spacing.md,
  },
  missionTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  missionName: {
    fontFamily: 'Nunito-Bold',
    fontSize: 16,
    color: colors.foreground,
    flex: 1,
  },
  missionNameDone: {
    textDecorationLine: 'line-through',
    color: colors.foreground + '55',
  },
  missionCheck: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  missionCheckDone: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  checkEmpty: {
    width: 9,
    height: 9,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: colors.foreground + '30',
  },
  missionMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  subjectPill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 8,
  },
  subjectText: {
    fontFamily: 'DMSans-Medium',
    fontSize: 11,
  },
  diffPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  diffText: {
    fontFamily: 'DMSans-Medium',
    fontSize: 11,
  },
  duePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    backgroundColor: colors.muted,
  },
  duePillUrgent: {
    backgroundColor: 'rgba(239,68,68,0.12)',
  },
  dueText: {
    fontFamily: 'DMSans-Medium',
    fontSize: 11,
    color: colors.foreground + '55',
  },
  dueTextUrgent: {
    color: colors.destructive,
  },

  // Empty
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: spacing.xxl,
    gap: spacing.sm,
  },
  emptyText: {
    fontFamily: 'DMSans-Regular',
    fontSize: 15,
    color: colors.foreground + '55',
  },
});
