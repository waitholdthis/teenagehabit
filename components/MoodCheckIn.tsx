import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  interpolateColor,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../constants/theme';

const SCREEN_W = Dimensions.get('window').width;
const TRACK_W = SCREEN_W - 64;
const THUMB_SZ = 36;
const MAX_X = TRACK_W - THUMB_SZ;

const CONTEXT_TAGS = ['School', 'Sleep', 'Friends', 'Family', 'Body', 'Mind'];

interface Props {
  visible: boolean;
  onComplete: (mood: number, tag: string | null) => void;
  onSkip: () => void;
}

export default function MoodCheckIn({ visible, onComplete, onSkip }: Props) {
  const [localMood, setLocalMood] = useState(5);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const thumbX = useSharedValue(MAX_X / 2);
  const startX = useSharedValue(MAX_X / 2);

  const syncMood = (val: number) => setLocalMood(val);

  const pan = Gesture.Pan()
    .onBegin(() => {
      startX.value = thumbX.value;
    })
    .onUpdate((e) => {
      thumbX.value = Math.min(Math.max(startX.value + e.translationX, 0), MAX_X);
      runOnJS(syncMood)(Math.round((thumbX.value / MAX_X) * 10));
    });

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: thumbX.value }],
    backgroundColor: interpolateColor(
      thumbX.value,
      [0, MAX_X / 2, MAX_X],
      ['#7C3AED', '#FBBF24', '#10B981']
    ),
  }));

  const fillStyle = useAnimatedStyle(() => ({
    width: thumbX.value + THUMB_SZ / 2,
    backgroundColor: interpolateColor(
      thumbX.value,
      [0, MAX_X / 2, MAX_X],
      ['rgba(124,58,237,0.18)', 'rgba(251,191,36,0.18)', 'rgba(16,185,129,0.18)']
    ),
  }));

  const moodLabel = localMood <= 3 ? 'Low' : localMood <= 6 ? 'Okay' : localMood <= 8 ? 'Good' : 'Great';

  return (
    <Modal visible={visible} animationType="fade" transparent={false} statusBarTranslucent>
      <SafeAreaView style={styles.root}>
        <View style={styles.inner}>
          {/* Icon */}
          <View style={styles.iconWrap}>
            <Ionicons
              name={localMood <= 3 ? 'cloud-outline' : localMood <= 6 ? 'partly-sunny-outline' : 'sunny-outline'}
              size={48}
              color={localMood <= 3 ? '#7C3AED' : localMood <= 6 ? '#FBBF24' : '#10B981'}
            />
          </View>

          <Text style={styles.heading}>How's the vibe today?</Text>
          <Text style={styles.sub}>Quick, no judgment.</Text>

          {/* Mood score display */}
          <Text style={[
            styles.moodLabel,
            { color: localMood <= 3 ? '#7C3AED' : localMood <= 6 ? '#FBBF24' : '#10B981' },
          ]}>
            {moodLabel}
          </Text>

          {/* Slider */}
          <View style={styles.sliderContainer}>
            {/* Track background */}
            <View style={styles.trackBg} />
            {/* Track fill */}
            <Animated.View style={[styles.trackFill, fillStyle]} />
            {/* Thumb */}
            <GestureDetector gesture={pan}>
              <Animated.View
                style={[styles.thumb, thumbStyle]}
                accessibilityRole="adjustable"
                accessibilityLabel={`Mood slider, current value ${localMood} out of 10`}
                accessibilityValue={{ min: 0, max: 10, now: localMood }}
              />
            </GestureDetector>
          </View>

          <View style={styles.sliderLabels}>
            <Text style={styles.sliderLabelText}>Low</Text>
            <Text style={styles.sliderLabelText}>High</Text>
          </View>

          {/* Context tags */}
          <Text style={styles.tagPrompt}>Anything specific?</Text>
          <View style={styles.tagGrid}>
            {CONTEXT_TAGS.map((tag) => (
              <Pressable
                key={tag}
                style={[styles.tag, selectedTag === tag && styles.tagSelected]}
                onPress={() => setSelectedTag(selectedTag === tag ? null : tag)}
                accessibilityRole="button"
                accessibilityState={{ selected: selectedTag === tag }}
              >
                <Text style={[styles.tagText, selectedTag === tag && styles.tagTextSelected]}>
                  {tag}
                </Text>
              </Pressable>
            ))}
          </View>

          {/* CTA */}
          <Pressable
            style={styles.cta}
            onPress={() => onComplete(localMood, selectedTag)}
            accessibilityRole="button"
            accessibilityLabel="Log mood and continue"
          >
            <Text style={styles.ctaText}>Log it</Text>
          </Pressable>

          <Pressable onPress={onSkip} accessibilityRole="button" accessibilityLabel="Skip mood check-in">
            <Text style={styles.skip}>Skip for now</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  inner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  iconWrap: {
    marginBottom: spacing.md,
  },
  heading: {
    fontFamily: 'Nunito-Black',
    fontSize: 28,
    color: colors.foreground,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  sub: {
    fontFamily: 'DMSans-Regular',
    fontSize: 15,
    color: colors.foreground + '65',
    marginBottom: spacing.lg,
  },
  moodLabel: {
    fontFamily: 'Nunito-ExtraBold',
    fontSize: 18,
    marginBottom: spacing.md,
  },

  // Slider
  sliderContainer: {
    width: TRACK_W,
    height: THUMB_SZ,
    position: 'relative',
    justifyContent: 'center',
  },
  trackBg: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
  },
  trackFill: {
    position: 'absolute',
    left: 0,
    height: 8,
    borderRadius: 4,
  },
  thumb: {
    position: 'absolute',
    width: THUMB_SZ,
    height: THUMB_SZ,
    borderRadius: THUMB_SZ / 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  sliderLabels: {
    width: TRACK_W,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
    marginBottom: spacing.xl,
  },
  sliderLabelText: {
    fontFamily: 'DMSans-Regular',
    fontSize: 12,
    color: colors.foreground + '50',
  },

  // Tags
  tagPrompt: {
    fontFamily: 'DMSans-Medium',
    fontSize: 14,
    color: colors.foreground + '70',
    alignSelf: 'flex-start',
    marginBottom: spacing.sm,
  },
  tagGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.xl,
    alignSelf: 'flex-start',
  },
  tag: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.blob,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  tagSelected: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  tagText: {
    fontFamily: 'DMSans-Medium',
    fontSize: 13,
    color: colors.foreground + '70',
  },
  tagTextSelected: {
    color: colors.primary,
  },

  // CTA
  cta: {
    width: TRACK_W,
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: radius.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  ctaText: {
    fontFamily: 'Nunito-ExtraBold',
    fontSize: 17,
    color: colors.white,
  },
  skip: {
    fontFamily: 'DMSans-Regular',
    fontSize: 13,
    color: colors.foreground + '45',
  },
});
