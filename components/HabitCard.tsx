import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../constants/theme';
import type { Habit } from '../constants/habits';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const DIFFICULTY_CONFIG = {
  'boss':      { label: 'Boss',  icon: 'star' as const,  color: '#FBBF24', bg: 'rgba(251,191,36,0.12)' },
  'quick-win': { label: 'Quick', icon: 'flash' as const, color: '#34D399', bg: 'rgba(52,211,153,0.12)' },
  'standard':  null,
};

interface Props {
  habit: Habit;
  onToggle: () => void;
}

export default function HabitCard({ habit, onToggle }: Props) {
  const cardScale = useSharedValue(1);
  const checkScale = useSharedValue(1);

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cardScale.value }],
  }));

  const checkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
  }));

  const handlePress = () => {
    cardScale.value = withSpring(0.97, { damping: 15, stiffness: 300 }, () => {
      cardScale.value = withSpring(1, { damping: 12, stiffness: 200 });
    });
    checkScale.value = withSpring(0.80, { damping: 10, stiffness: 400 }, () => {
      checkScale.value = withSpring(1.12, { damping: 8, stiffness: 300 }, () => {
        checkScale.value = withSpring(1, { damping: 12, stiffness: 200 });
      });
    });
    onToggle();
  };

  const diff = DIFFICULTY_CONFIG[habit.difficulty];

  return (
    <AnimatedPressable
      style={[styles.card, cardStyle, habit.completed && styles.cardDone]}
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel={`${habit.name}, ${habit.completed ? 'completed' : 'incomplete'}`}
      accessibilityState={{ checked: habit.completed }}
    >
      <View style={[styles.iconWrap, { backgroundColor: habit.color + '22' }]}>
        <Ionicons name={habit.icon as any} size={22} color={habit.color} />
      </View>

      <View style={styles.info}>
        <Text style={[styles.name, habit.completed && styles.nameDone]} numberOfLines={1}>
          {habit.name}
        </Text>
        <View style={styles.meta}>
          <Ionicons name="time-outline" size={12} color={colors.foreground + '55'} />
          <Text style={styles.time}>{habit.time}</Text>
          {habit.streak > 0 && (
            <View style={styles.streakPill}>
              <Ionicons name="flame" size={10} color={colors.primary} />
              <Text style={styles.streakText}>{habit.streak}</Text>
            </View>
          )}
          {diff && (
            <View style={[styles.diffPill, { backgroundColor: diff.bg }]}>
              <Ionicons name={diff.icon} size={10} color={diff.color} />
              <Text style={[styles.diffText, { color: diff.color }]}>{diff.label}</Text>
            </View>
          )}
        </View>
      </View>

      <Animated.View style={[styles.check, checkStyle, habit.completed && styles.checkDone]}>
        {habit.completed ? (
          <Ionicons name="checkmark" size={18} color={colors.white} />
        ) : (
          <View style={styles.checkEmpty} />
        )}
      </Animated.View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm + 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 5,
    gap: spacing.sm + 4,
  },
  cardDone: {
    opacity: 0.65,
    backgroundColor: 'rgba(16,185,129,0.06)',
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
  },
  name: {
    fontFamily: 'Nunito-Bold',
    fontSize: 16,
    color: colors.foreground,
    marginBottom: 4,
  },
  nameDone: {
    textDecorationLine: 'line-through',
    color: colors.foreground + '60',
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 4,
  },
  time: {
    fontFamily: 'DMSans-Regular',
    fontSize: 12,
    color: colors.foreground + '55',
  },
  streakPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    gap: 2,
  },
  streakText: {
    fontFamily: 'DMSans-Medium',
    fontSize: 11,
    color: colors.primary,
  },
  diffPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    gap: 2,
  },
  diffText: {
    fontFamily: 'DMSans-Medium',
    fontSize: 11,
  },
  check: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkDone: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  checkEmpty: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: colors.foreground + '30',
  },
});
