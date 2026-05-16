import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../../constants/theme';

export default function StatsScreen() {
  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.center}>
        <Ionicons name="bar-chart-outline" size={56} color={colors.border} />
        <Text style={styles.title}>Your Stats</Text>
        <Text style={styles.sub}>Coming soon</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.sm },
  title: { fontFamily: 'Nunito-ExtraBold', fontSize: 20, color: colors.foreground },
  sub: { fontFamily: 'DMSans-Regular', fontSize: 14, color: colors.foreground + '60' },
});
