import React, { useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../constants/theme';

interface Props {
  visible: boolean;
  onClose: () => void;
}

const BREATHING_STEPS = [
  { label: 'Breathe IN',  duration: '4 seconds', icon: 'arrow-up-circle-outline'  as const, color: '#10B981' },
  { label: 'Hold',        duration: '7 seconds', icon: 'pause-circle-outline'     as const, color: '#FBBF24' },
  { label: 'Breathe OUT', duration: '8 seconds', icon: 'arrow-down-circle-outline' as const, color: '#60A5FA' },
];

const GROUNDING_STEPS = [
  { n: 5, sense: 'things you can SEE',   icon: 'eye-outline'      as const },
  { n: 4, sense: 'things you can TOUCH', icon: 'hand-left-outline' as const },
  { n: 3, sense: 'things you can HEAR',  icon: 'ear-outline'       as const },
  { n: 2, sense: 'things you can SMELL', icon: 'rose-outline'      as const },
  { n: 1, sense: 'thing you can TASTE',  icon: 'water-outline'     as const },
];

export default function StressKit({ visible, onClose }: Props) {
  const translateY = useSharedValue(800);

  useEffect(() => {
    translateY.value = visible
      ? withSpring(0, { damping: 22, stiffness: 180 })
      : withSpring(800, { damping: 20, stiffness: 200 });
  }, [visible]);

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <Animated.View style={[styles.sheet, sheetStyle]}>
          {/* Handle */}
          <View style={styles.handle} />

          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Ionicons name="heart-outline" size={20} color={colors.destructive} />
              <Text style={styles.headerTitle}>First Aid</Text>
            </View>
            <Pressable
              onPress={onClose}
              style={styles.closeBtn}
              accessibilityRole="button"
              accessibilityLabel="Close first aid kit"
            >
              <Ionicons name="close" size={20} color={colors.foreground + '60'} />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
            {/* Breathing card */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>4-7-8 Breathing</Text>
              <Text style={styles.cardSub}>Activates your nervous system's off switch.</Text>
              <View style={styles.breathingSteps}>
                {BREATHING_STEPS.map((step) => (
                  <View key={step.label} style={styles.breathStep}>
                    <View style={[styles.breathIcon, { backgroundColor: step.color + '18' }]}>
                      <Ionicons name={step.icon} size={22} color={step.color} />
                    </View>
                    <Text style={styles.breathLabel}>{step.label}</Text>
                    <Text style={[styles.breathDuration, { color: step.color }]}>
                      {step.duration}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Grounding card */}
            <View style={[styles.card, { marginTop: spacing.md }]}>
              <Text style={styles.cardTitle}>5-4-3-2-1 Grounding</Text>
              <Text style={styles.cardSub}>Pulls you back into your body, right now.</Text>
              <View style={styles.groundingList}>
                {GROUNDING_STEPS.map((step) => (
                  <View key={step.n} style={styles.groundStep}>
                    <View style={styles.groundNum}>
                      <Text style={styles.groundNumText}>{step.n}</Text>
                    </View>
                    <Ionicons name={step.icon} size={16} color={colors.foreground + '60'} />
                    <Text style={styles.groundSense}>{step.sense}</Text>
                  </View>
                ))}
              </View>
            </View>

            <Pressable
              style={styles.doneBtn}
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Close first aid kit"
            >
              <Text style={styles.doneBtnText}>I'm good, thanks</Text>
            </Pressable>
          </ScrollView>
        </Animated.View>
      </View>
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
    maxHeight: '85%',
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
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
  },

  // Card
  card: {
    backgroundColor: colors.muted,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  cardTitle: {
    fontFamily: 'Nunito-Bold',
    fontSize: 16,
    color: colors.foreground,
    marginBottom: 4,
  },
  cardSub: {
    fontFamily: 'DMSans-Regular',
    fontSize: 13,
    color: colors.foreground + '65',
    marginBottom: spacing.md,
  },

  // Breathing
  breathingSteps: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  breathStep: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
  },
  breathIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  breathLabel: {
    fontFamily: 'DMSans-Medium',
    fontSize: 11,
    color: colors.foreground,
    textAlign: 'center',
  },
  breathDuration: {
    fontFamily: 'Nunito-Bold',
    fontSize: 12,
    textAlign: 'center',
  },

  // Grounding
  groundingList: {
    gap: spacing.sm,
  },
  groundStep: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  groundNum: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  groundNumText: {
    fontFamily: 'Nunito-Black',
    fontSize: 14,
    color: colors.primary,
  },
  groundSense: {
    fontFamily: 'DMSans-Regular',
    fontSize: 13,
    color: colors.foreground + '80',
    flex: 1,
  },

  // Done button
  doneBtn: {
    marginTop: spacing.lg,
    backgroundColor: colors.accent,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  doneBtnText: {
    fontFamily: 'Nunito-ExtraBold',
    fontSize: 16,
    color: colors.white,
  },
});
