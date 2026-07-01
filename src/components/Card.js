import React, { useRef } from 'react';
import { View, Image, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { PressableScale } from './Button';
import { SPACING, RADIUS, TYPOGRAPHY, CARD_SHADOW } from '../utils/theme';

export const ProductCard = ({ product, onPress }) => {
  const { colors, shadows, state, toggleFavorite } = useApp();
  const isFavorite = state.favorites.includes(product.id);
  const heartScale = useRef(new Animated.Value(1)).current;
  const imageScale = useRef(new Animated.Value(1)).current;

  const handleFavoritePress = () => {
    toggleFavorite(product.id);
    Animated.sequence([
      Animated.timing(heartScale, {
        toValue: 1.4,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.spring(heartScale, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressIn = () => {
    Animated.spring(imageScale, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 30,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(imageScale, {
      toValue: 1,
      useNativeDriver: true,
      friction: 4,
    }).start();
  };

  return (
    <PressableScale
      onPress={onPress}
      activeScale={0.97}
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          ...CARD_SHADOW,
          shadowColor: state.theme === 'dark' ? '#000000' : '#6C63FF',
        },
      ]}
    >
      <View style={styles.imageContainer}>
        <Animated.View style={[styles.imageWrapper, { transform: [{ scale: imageScale }] }]}>
          <Image
            source={{ uri: product.images[0] }}
            style={styles.image}
            resizeMode="cover"
          />
        </Animated.View>

        {product.discount > 0 && (
          <View style={[styles.saleBadge, { backgroundColor: colors.secondary }]}>
            <Text style={styles.saleText}>{product.discount}% OFF</Text>
          </View>
        )}

        <PressableScale
          onPress={handleFavoritePress}
          activeScale={0.8}
          style={styles.heartBtn}
        >
          <Animated.View style={{ transform: [{ scale: heartScale }] }}>
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={20}
              color={isFavorite ? colors.secondary : '#9CA3AF'}
            />
          </Animated.View>
        </PressableScale>
      </View>

      <View style={styles.info}>
        <Text style={[styles.brand, { color: colors.textSecondary }]}>
          {product.brand}
        </Text>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
          {product.name}
        </Text>

        <View style={styles.ratingRow}>
          <Ionicons name="star" size={14} color="#FBBF24" />
          <Text style={[styles.rating, { color: colors.text }]}>
            {product.rating}
          </Text>
          <Text style={[styles.reviewCount, { color: colors.textSecondary }]}>
            ({product.reviews})
          </Text>
        </View>

        <View style={styles.priceRow}>
          <Text style={[styles.price, { color: colors.primary }]}>
            ${product.price.toFixed(2)}
          </Text>
          {product.originalPrice && (
            <Text style={styles.originalPrice}>
              ${product.originalPrice.toFixed(2)}
            </Text>
          )}
        </View>
      </View>
    </PressableScale>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    margin: SPACING.xs,
    overflow: 'hidden',
  },
  imageContainer: {
    height: 150,
    backgroundColor: '#F3F4F6',
    position: 'relative',
    overflow: 'hidden',
  },
  imageWrapper: {
    width: '100%',
    height: '100%',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  saleBadge: {
    position: 'absolute',
    top: SPACING.sm,
    left: SPACING.sm,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADIUS.sm,
  },
  saleText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  heartBtn: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    backgroundColor: '#FFFFFF',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  info: {
    padding: SPACING.sm,
  },
  brand: {
    fontSize: 11,
    textTransform: 'uppercase',
    fontWeight: '500',
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  rating: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  reviewCount: {
    fontSize: 11,
    marginLeft: 2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    flexWrap: 'wrap',
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
  },
  originalPrice: {
    fontSize: 12,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
    marginLeft: SPACING.sm,
  },
});
