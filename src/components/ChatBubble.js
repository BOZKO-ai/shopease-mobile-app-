import React, { useEffect } from 'react';
import { StyleSheet, View, Text, Image } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '../context/AppContext';
import { AishaProductCard } from './AishaProductCard';
import { SPACING, RADIUS, TYPOGRAPHY, SHADOWS, GRADIENTS } from '../utils/theme';

export const ChatBubble = ({ message, isUser, showAvatar, timestamp }) => {
  const { colors, state } = useApp();

  // Reanimated entrance animation values
  const opacity = useSharedValue(0);
  const translateX = useSharedValue(isUser ? 40 : -40);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 350 });
    translateX.value = withSpring(0, { damping: 14, stiffness: 130 });
  }, []);

  const bubbleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateX: translateX.value }],
  }));

  // Format timestamp (time as "2:34 PM" format)
  const formatTime = (dateInput) => {
    if (!dateInput) return '';
    const date = new Date(dateInput);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <Animated.View
      style={[
        styles.rowContainer,
        {
          justifyContent: isUser ? 'flex-end' : 'flex-start',
        },
        bubbleAnimatedStyle,
      ]}
    >
      {/* Aisha Avatar (shown on left, only if showAvatar is true) */}
      {!isUser && (
        <View style={styles.avatarPlaceholder}>
          {showAvatar ? (
            <LinearGradient
              colors={GRADIENTS.primary}
              style={styles.avatar}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="sparkles" size={14} color="#FFFFFF" />
            </LinearGradient>
          ) : null}
        </View>
      )}

      {/* Bubble Container */}
      <View style={[styles.bubbleWrapper, { alignSelf: isUser ? 'flex-end' : 'flex-start' }]}>
        <View
          style={[
            styles.bubble,
            {
              backgroundColor: isUser ? colors.primary : colors.card,
              borderTopRightRadius: isUser ? 4 : 18,
              borderTopLeftRadius: isUser ? 18 : 4,
              borderBottomLeftRadius: 18,
              borderBottomRightRadius: 18,
              maxWidth: isUser ? SCREEN_WIDTH_BUBBLE_USER : SCREEN_WIDTH_BUBBLE_AISHA,
              ...(!isUser && SHADOWS[state.theme]),
            },
          ]}
        >
          <Text
            style={[
              styles.messageText,
              {
                color: isUser ? '#FFFFFF' : colors.text,
              },
            ]}
          >
            {message.text}
          </Text>
        </View>

        {/* Timestamp */}
        <Text
          style={[
            styles.timestamp,
            {
              color: isUser ? 'rgba(255, 255, 255, 0.6)' : colors.textSecondary,
              textAlign: isUser ? 'right' : 'left',
              paddingHorizontal: SPACING.xs,
            },
          ]}
        >
          {formatTime(timestamp || message.timestamp)}
        </Text>

        {/* Recommendation Product Cards List */}
        {!isUser && message.products && message.products.length > 0 && (
          <View style={styles.productsList}>
            {message.products.map((product) => (
              <AishaProductCard key={product.id} product={product} />
            ))}
          </View>
        )}
      </View>
    </Animated.View>
  );
};

const SCREEN_WIDTH_BUBBLE_USER = '75%';
const SCREEN_WIDTH_BUBBLE_AISHA = '80%';

const styles = StyleSheet.create({
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
    width: '100%',
  },
  avatarPlaceholder: {
    width: 28,
    height: 28,
    marginRight: SPACING.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bubbleWrapper: {
    flexDirection: 'column',
  },
  bubble: {
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
  },
  timestamp: {
    fontSize: 10,
    marginTop: 4,
  },
  productsList: {
    marginTop: SPACING.sm,
    width: 280, // Adjust width container for cards
  },
});
