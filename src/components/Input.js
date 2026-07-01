import React, { useState, useRef, useEffect } from 'react';
import { View, TextInput, Text, StyleSheet, Animated, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { SPACING, RADIUS, TYPOGRAPHY } from '../utils/theme';

export const Input = ({
  label,
  value,
  onChangeText,
  secureTextEntry,
  error,
  icon,
  keyboardType = 'default',
  autoCapitalize = 'none',
  onFocus,
  onBlur,
  ...props
}) => {
  const { colors } = useApp();
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const focusAnim = useRef(new Animated.Value(0)).current;
  const labelAnim = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(focusAnim, {
      toValue: isFocused ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isFocused]);

  useEffect(() => {
    Animated.timing(labelAnim, {
      toValue: isFocused || value ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isFocused, value]);

  const borderColor = focusAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.border, colors.primary],
  });

  const labelTranslateY = labelAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [16, -10],
  });

  const labelFontSize = labelAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [14, 11],
  });

  const handleFocus = (e) => {
    setIsFocused(true);
    if (onFocus) onFocus(e);
  };

  const handleBlur = (e) => {
    setIsFocused(false);
    if (onBlur) onBlur(e);
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.inputWrapper,
          {
            borderColor: error ? colors.secondary : borderColor,
            backgroundColor: colors.inputBg,
          },
        ]}
      >
        {icon && (
          <Ionicons
            name={icon}
            size={20}
            color={error ? colors.secondary : isFocused ? colors.primary : colors.textSecondary}
            style={styles.icon}
          />
        )}

        <View style={styles.inputContainer}>
          <Animated.Text
            style={[
              styles.label,
              {
                color: error
                  ? colors.secondary
                  : isFocused
                  ? colors.primary
                  : colors.textSecondary,
                transform: [{ translateY: labelTranslateY }],
                fontSize: labelFontSize,
                backgroundColor: colors.inputBg,
                paddingHorizontal: 4,
              },
            ]}
          >
            {label}
          </Animated.Text>
          <TextInput
            value={value}
            onChangeText={onChangeText}
            secureTextEntry={secureTextEntry && !showPassword}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            onFocus={handleFocus}
            onBlur={handleBlur}
            style={[styles.input, { color: colors.text }]}
            {...props}
          />
        </View>

        {secureTextEntry && (
          <Pressable onPress={() => setShowPassword(!showPassword)} style={styles.eyeBtn}>
            <Ionicons
              name={showPassword ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={colors.textSecondary}
            />
          </Pressable>
        )}
      </Animated.View>

      {error && (
        <Text style={[styles.errorText, { color: colors.secondary }]}>{error}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.lg,
    width: '100%',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    borderWidth: 1.5,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
  },
  icon: {
    marginRight: SPACING.sm,
  },
  inputContainer: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
  },
  label: {
    position: 'absolute',
    left: 0,
    zIndex: 1,
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingTop: 12,
    height: '100%',
  },
  eyeBtn: {
    padding: SPACING.xs,
  },
  errorText: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    marginTop: 4,
    marginLeft: SPACING.xs,
  },
});
