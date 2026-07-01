import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '../context/AppContext';
import { SPACING, RADIUS, SHADOWS, GRADIENTS } from '../utils/theme';

export const TypingIndicator = () => {
  const { colors, state } = useApp();

  // Container entrance animation
  const containerOpacity = useSharedValue(0);
  const containerScale = useSharedValue(0.85);

  // Dots scaling shared values
  const dot1Scale = useSharedValue(1);
  const dot2Scale = useSharedValue(1);
  const dot3Scale = useSharedValue(1);

  useEffect(() => {
    // 1. Entrance animation
    containerOpacity.value = withTiming(1, { duration: 250 });
    containerScale.value = withSpring(1, { damping: 14 });

    // 2. Loop staggered animation for dots
    const animateDot = (scaleVal, delay) => {
      scaleVal.value = withDelay(
        delay,
        withRepeat(
          withSequence(
            withTiming(1.4, { duration: 300 }),
            withTiming(1, { duration: 300 })
          ),
          -1,
          false
        )
      );
    };

    animateDot(dot1Scale, 0);
    animateDot(dot2Scale, 150);
    animateDot(dot3Scale, 300);

    return () => {
      // Clean up values
      dot1Scale.value = 1;
      dot2Scale.value = 1;
      dot3Scale.value = 1;
    };
  }, []);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
    transform: [{ scale: containerScale.value }],
  }));

  const dot1Style = useAnimatedStyle(() => ({
    transform: [{ scale: dot1Scale.value }],
  }));

  const dot2Style = useAnimatedStyle(() => ({
    transform: [{ scale: dot2Scale.value }],
  }));

  const dot3Style = useAnimatedStyle(() => ({
    transform: [{ scale: dot3Scale.value }],
  }));

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      {/* Small Avatar on Left */}
      <View style={styles.avatarWrapper}>
        <LinearGradient
          colors={GRADIENTS.primary}
          style={styles.avatar}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Ionicons name="sparkles" size={14} color="#FFFFFF" />
        </LinearGradient>
      </View>

      {/* Typing Bubble */}
      <View
        style={[
          styles.bubble,
          {
            backgroundColor: colors.card,
            ...SHADOWS[state.theme],
          },
        ]}
      >
        <Animated.View style={[styles.dot, { backgroundColor: colors.primary }, dot1Style]} />
        <Animated.View style={[styles.dot, { backgroundColor: colors.primary }, dot2Style]} />
        <Animated.View style={[styles.dot, { backgroundColor: colors.primary }, dot3Style]} />
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
    width: '100%',
  },
  avatarWrapper: {
    width: 28,
    height: 28,
    marginRight: SPACING.sm,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bubble: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 38,
    width: 56,
    borderRadius: 18,
    borderTopLeftRadius: 4,
    paddingHorizontal: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 2,
  },
});
