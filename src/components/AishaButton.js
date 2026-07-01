import React, { useEffect } from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useApp } from '../context/AppContext';
import { useAisha } from '../context/AishaContext';
import { GRADIENTS } from '../utils/theme';

export const AishaButton = () => {
  const { colors } = useApp();
  const { state, openChat } = useAisha();
  const navigation = useNavigation();

  // Reanimated shared values
  const scale = useSharedValue(0);
  const pressScale = useSharedValue(1);
  const pulseScale = useSharedValue(1);
  const rotation = useSharedValue(0);

  useEffect(() => {
    // 1. Mount entrance spring animation (scale 0 -> 1)
    scale.value = withSpring(1, { damping: 12, stiffness: 200 });

    // 2. Idle pulse animation: scale 1.0 -> 1.06 -> 1.0 every 3 seconds (600ms up, 600ms down, 1800ms wait)
    pulseScale.value = withRepeat(
      withSequence(
        withTiming(1.06, { duration: 600 }),
        withTiming(1.0, { duration: 600 }),
        withTiming(1.0, { duration: 1800 })
      ),
      -1,
      false
    );
  }, []);

  // 3. Rotation animation: rotate icon 0° -> 15° when chat opens
  useEffect(() => {
    rotation.value = withSpring(state.isOpen ? 1 : 0, { damping: 15 });
  }, [state.isOpen]);

  // Press handlers for scale feedback
  const handlePressIn = () => {
    pressScale.value = withSpring(0.9, { damping: 10, stiffness: 200 });
  };

  const handlePressOut = () => {
    pressScale.value = withSpring(1.0, { damping: 10, stiffness: 200 });
  };

  const handlePress = () => {
    openChat();
    navigation.navigate('Aisha');
  };

  // Badge check (show red dot if last message is from Aisha and chat is closed)
  const hasUnread =
    state.messages.length > 0 &&
    !state.messages[state.messages.length - 1].isUser &&
    !state.isOpen;

  // Animated styles
  const buttonAnimatedStyle = useAnimatedStyle(() => {
    const combinedScale = scale.value * pressScale.value * pulseScale.value;
    return {
      transform: [{ scale: combinedScale }],
    };
  });

  const iconAnimatedStyle = useAnimatedStyle(() => {
    const angle = interpolate(rotation.value, [0, 1], [0, 15]);
    return {
      transform: [{ rotate: `${angle}deg` }],
    };
  });

  return (
    <Animated.View style={[styles.container, buttonAnimatedStyle]}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
        style={styles.pressable}
      >
        <LinearGradient
          colors={GRADIENTS.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}
        >
          <Animated.View style={iconAnimatedStyle}>
            <Ionicons name="chatbubble-ellipses" size={26} color="#FFFFFF" />
          </Animated.View>

          {/* Unread message badge */}
          {hasUnread && (
            <View style={[styles.badge, { backgroundColor: colors.secondary }]} />
          )}
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 90,
    right: 20,
    width: 56,
    height: 56,
    zIndex: 999,
    // Shadow style (theme card shadow + extra elevation)
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 14,
    elevation: 12,
  },
  pressable: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
});
