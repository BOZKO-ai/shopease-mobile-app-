import React, { useRef, useState } from 'react';
import {
  Pressable,
  Animated,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '../context/AppContext';
import { SPACING, RADIUS, TYPOGRAPHY, GRADIENTS } from '../utils/theme';

// ─── PressableScale ───────────────────────────────────────────────────────────
export const PressableScale = ({ children, onPress, style, disabled, activeScale = 0.95 }) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: activeScale,
      useNativeDriver: true,
      speed: 50,
      bounciness: 0,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={({ pressed }) => [
        typeof style === 'function' ? style({ pressed }) : style,
        { opacity: disabled ? 0.6 : 1 },
      ]}
    >
      <Animated.View style={{ transform: [{ scale }] }}>
        {children}
      </Animated.View>
    </Pressable>
  );
};

// ─── PrimaryButton (gradient) ─────────────────────────────────────────────────
export const PrimaryButton = ({ title, onPress, loading, disabled, icon, style, textStyle }) => {
  const { colors } = useApp();

  return (
    <PressableScale
      onPress={loading || disabled ? null : onPress}
      disabled={disabled}
      style={[styles.primaryButtonOuter, style]}
    >
      <LinearGradient
        colors={disabled ? [colors.border, colors.border] : GRADIENTS.primary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.primaryButtonGradient}
      >
        {loading ? (
          <ActivityIndicator size="small" color="#FFFFFF" />
        ) : (
          <View style={styles.buttonContent}>
            {icon && (
              <Ionicons name={icon} size={18} color="#FFFFFF" style={styles.buttonIcon} />
            )}
            <Text style={[styles.primaryButtonText, textStyle]}>{title}</Text>
          </View>
        )}
      </LinearGradient>
    </PressableScale>
  );
};

// ─── AddToCartButton (morphing + "+1" float animation) ───────────────────────
export const AddToCartButton = ({ onPress, style }) => {
  const { colors } = useApp();
  const [status, setStatus] = useState('idle'); // idle | loading | success
  const widthAnim = useRef(new Animated.Value(220)).current;

  // "+1" floating animation values
  const plusOneTranslateY = useRef(new Animated.Value(0)).current;
  const plusOneOpacity = useRef(new Animated.Value(0)).current;

  const triggerPlusOneAnimation = () => {
    plusOneTranslateY.setValue(0);
    plusOneOpacity.setValue(1);
    Animated.parallel([
      Animated.timing(plusOneTranslateY, {
        toValue: -70,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.timing(plusOneOpacity, {
        toValue: 0,
        duration: 900,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePress = () => {
    if (status !== 'idle') return;
    setStatus('loading');

    Animated.timing(widthAnim, {
      toValue: 56,
      duration: 250,
      useNativeDriver: false,
    }).start(() => {
      setTimeout(() => {
        setStatus('success');
        if (onPress) onPress();
        triggerPlusOneAnimation();

        setTimeout(() => {
          Animated.timing(widthAnim, {
            toValue: 220,
            duration: 250,
            useNativeDriver: false,
          }).start(() => {
            setStatus('idle');
          });
        }, 1500);
      }, 800);
    });
  };

  return (
    <View style={styles.addToCartWrapper}>
      <PressableScale onPress={handlePress} activeScale={0.96} style={style}>
        <Animated.View
          style={[
            styles.addToCartBtn,
            {
              width: widthAnim,
              borderRadius: status === 'idle' ? RADIUS.md : 28,
              overflow: 'hidden',
            },
          ]}
        >
          <LinearGradient
            colors={status === 'success' ? [colors.success, colors.success] : GRADIENTS.primary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.addToCartGradient}
          >
            {status === 'idle' && (
              <View style={styles.buttonContent}>
                <Ionicons
                  name="cart-outline"
                  size={20}
                  color="#FFFFFF"
                  style={{ marginRight: SPACING.sm }}
                />
                <Text style={styles.primaryButtonText}>Add to Cart</Text>
              </View>
            )}
            {status === 'loading' && (
              <ActivityIndicator size="small" color="#FFFFFF" />
            )}
            {status === 'success' && (
              <Ionicons name="checkmark-circle-outline" size={26} color="#FFFFFF" />
            )}
          </LinearGradient>
        </Animated.View>
      </PressableScale>

      {/* Floating "+1" micro-animation */}
      <Animated.View
        style={[
          styles.plusOneContainer,
          {
            opacity: plusOneOpacity,
            transform: [{ translateY: plusOneTranslateY }],
          },
        ]}
        pointerEvents="none"
      >
        <Text style={[styles.plusOneText, { color: colors.primary }]}>+1</Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  primaryButtonOuter: {
    height: 56,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    width: '100%',
  },
  primaryButtonGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonIcon: {
    marginRight: SPACING.sm,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: TYPOGRAPHY.subheading.fontSize,
    fontWeight: '700',
  },
  addToCartWrapper: {
    alignItems: 'center',
    position: 'relative',
  },
  addToCartBtn: {
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    overflow: 'hidden',
  },
  addToCartGradient: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusOneContainer: {
    position: 'absolute',
    top: -10,
    alignSelf: 'center',
    pointerEvents: 'none',
  },
  plusOneText: {
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
});
