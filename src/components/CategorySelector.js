import React, { useRef, useEffect } from 'react';
import { ScrollView, Text, StyleSheet, Animated } from 'react-native';
import { CATEGORIES } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { PressableScale } from './Button';
import { SPACING, RADIUS, TYPOGRAPHY } from '../utils/theme';

export const CategorySelector = ({ selectedCategory, onSelectCategory }) => {
  const { colors } = useApp();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContainer}
    >
      {CATEGORIES.map((category) => {
        const isActive = selectedCategory === category.id;

        return (
          <CategoryChip
            key={category.id}
            category={category}
            isActive={isActive}
            onPress={() => onSelectCategory(category.id)}
            colors={colors}
          />
        );
      })}
    </ScrollView>
  );
};

const CategoryChip = ({ category, isActive, onPress, colors }) => {
  const scaleVal = useRef(new Animated.Value(isActive ? 1.08 : 1)).current;

  useEffect(() => {
    Animated.spring(scaleVal, {
      toValue: isActive ? 1.08 : 1,
      useNativeDriver: true,
      friction: 6,
      tension: 40,
    }).start();
  }, [isActive]);

  return (
    <Animated.View style={{ transform: [{ scale: scaleVal }] }}>
      <PressableScale
        onPress={onPress}
        activeScale={0.96}
        style={[
          styles.chip,
          {
            backgroundColor: isActive ? colors.primary : colors.card,
            borderColor: isActive ? colors.primary : colors.border,
          },
        ]}
      >
        <Text
          style={[
            styles.chipText,
            {
              color: isActive ? '#FFFFFF' : colors.textSecondary,
              fontWeight: isActive ? '700' : '500',
            },
          ]}
        >
          {category.name}
        </Text>
      </PressableScale>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  chip: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.pill,
    borderWidth: 1.5,
    marginRight: SPACING.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chipText: {
    fontSize: TYPOGRAPHY.body.fontSize,
  },
});
