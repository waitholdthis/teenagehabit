import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getEmberState } from '../constants/ember';
import { radius, spacing } from '../constants/theme';

interface Props {
  streak: number;
  size?: 'sm' | 'md';
}

export default function StreakBadge({ streak, size = 'md' }: Props) {
  const ember = getEmberState(streak);
  const isSm = size === 'sm';

  return (
    <View>
      <View style={[styles.badge, { backgroundColor: ember.bg }, isSm && styles.badgeSm]}>
        <Ionicons
          name={ember.icon}
          size={isSm ? 12 : 18}
          color={ember.color}
        />
        <Text style={[styles.num, { color: ember.color }, isSm && styles.numSm]}>
          {streak}
        </Text>
      </View>
      {!isSm && (
        <Text style={[styles.label, { color: ember.color + 'CC' }]}>
          {ember.label}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.xs + 1,
    borderRadius: radius.blob,
    alignSelf: 'flex-start',
    gap: 4,
  },
  badgeSm: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  num: {
    fontFamily: 'Nunito-Black',
    fontSize: 20,
  },
  numSm: {
    fontSize: 11,
    fontFamily: 'DMSans-Medium',
  },
  label: {
    fontFamily: 'DMSans-Regular',
    fontSize: 13,
    marginTop: 2,
    marginLeft: 2,
  },
});
