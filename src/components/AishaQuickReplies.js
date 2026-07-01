import React from 'react';
import { StyleSheet, Text, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import { PressableScale } from './Button';
import { SPACING, RADIUS, TYPOGRAPHY } from '../utils/theme';

export const DEFAULT_CHIPS = [
  "🔥 What's trending?",
  "🎁 Gift ideas under $50",
  "⚡ Flash sale picks",
  "📱 Best electronics",
  "👗 Fashion for women",
  "🏠 Home essentials",
];

export const getContextualChips = (messageText) => {
  if (!messageText) return DEFAULT_CHIPS.slice(0, 3);
  
  const text = messageText.toLowerCase();
  if (text.includes('headphones') || text.includes('soundmax') || text.includes('audio')) {
    return ['Compare audio 🎧', 'Smart fitness trackers ⌚', 'What is the shipping cost? 📦'];
  }
  if (text.includes('jacket') || text.includes('silk') || text.includes('fashion') || text.includes('blouse')) {
    return ['Size chart help 📐', 'Skincare recommendations ✨', '🔥 What\'s trending?'];
  }
  if (text.includes('glow') || text.includes('skin') || text.includes('beauty') || text.includes('serum')) {
    return ['Show beauty kits 🧴', '🎁 Gift ideas under $50', '30-day return policy 📦'];
  }
  if (text.includes('policy') || text.includes('return') || text.includes('shipping')) {
    return ['Browse catalog 🔍', '⚡ Flash sale picks', '🔥 What\'s trending?'];
  }
  
  // Default dynamic subset
  return [
    '⚡ Flash sale picks',
    '🎁 Gift ideas under $50',
    '🔥 What\'s trending?',
  ];
};

export const AishaQuickReplies = ({ onSelectChip, currentChips = DEFAULT_CHIPS }) => {
  const { colors } = useApp();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {currentChips.map((chip, idx) => (
        <PressableScale
          key={idx}
          onPress={() => onSelectChip(chip)}
          activeScale={0.92}
          style={[
            styles.chip,
            {
              backgroundColor: colors.card,
              borderColor: colors.primary,
            },
          ]}
        >
          <Text style={[styles.chipText, { color: colors.primary }]}>{chip}</Text>
        </PressableScale>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 50,
    borderWidth: 1.5,
    marginRight: SPACING.sm,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
