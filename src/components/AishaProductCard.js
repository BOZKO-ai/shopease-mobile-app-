import React from 'react';
import { StyleSheet, View, Text, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { useAisha } from '../context/AishaContext';
import { PressableScale } from './Button';
import { SPACING, RADIUS, TYPOGRAPHY } from '../utils/theme';

export const AishaProductCard = ({ product }) => {
  const { colors } = useApp();
  const { closeChat } = useAisha();
  const navigation = useNavigation();

  const handlePress = () => {
    // 1. Close Aisha modal
    closeChat(); // context state close
    navigation.goBack(); // modal close

    // 2. Navigate to product detail screen
    navigation.navigate('ProductDetail', { productId: product.id });
  };

  const discount = product.discount || 0;

  return (
    <View style={[styles.card, { backgroundColor: colors.background, borderColor: colors.border }]}>
      {/* Product Image */}
      <Image
        source={{ uri: product.images[0] }}
        style={styles.image}
        resizeMode="cover"
      />

      {/* Product Info */}
      <View style={styles.infoCol}>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={[styles.brand, { color: colors.textSecondary }]}>
          {product.brand}
        </Text>

        {/* Rating Row */}
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={12} color="#FBBF24" />
          <Text style={[styles.ratingVal, { color: colors.text }]}>
            {' '}{product.rating.toFixed(1)}
          </Text>
          <Text style={[styles.reviewsCount, { color: colors.textSecondary }]}>
            {' '}({product.reviews})
          </Text>
        </View>

        {/* Price Row */}
        <View style={styles.priceRow}>
          <Text style={[styles.price, { color: colors.primary }]}>
            ${product.price.toFixed(2)}
          </Text>
          
          {product.originalPrice && (
            <Text style={[styles.originalPrice, { color: colors.textSecondary }]}>
              ${product.originalPrice.toFixed(2)}
            </Text>
          )}

          {discount > 0 && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{discount}% OFF</Text>
            </View>
          )}
        </View>

        {/* View Product Button */}
        <PressableScale
          onPress={handlePress}
          activeScale={0.96}
          style={[styles.btn, { borderColor: colors.primary }]}
        >
          <Text style={[styles.btnText, { color: colors.primary }]}>View Product</Text>
        </PressableScale>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    padding: 10,
    marginBottom: 8,
    width: '100%',
    alignItems: 'center',
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 12,
  },
  infoCol: {
    flex: 1,
    marginLeft: SPACING.md,
    justifyContent: 'center',
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
  },
  brand: {
    fontSize: 11,
    marginTop: 1,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  ratingVal: {
    fontSize: 11,
    fontWeight: '700',
  },
  reviewsCount: {
    fontSize: 10,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    flexWrap: 'wrap',
  },
  price: {
    fontSize: 13,
    fontWeight: '700',
  },
  originalPrice: {
    fontSize: 11,
    textDecorationLine: 'line-through',
    marginLeft: 6,
  },
  discountBadge: {
    backgroundColor: '#FF6584',
    borderRadius: RADIUS.pill,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 6,
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '700',
  },
  btn: {
    borderWidth: 1,
    borderRadius: RADIUS.pill,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
    width: '100%',
  },
  btnText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
