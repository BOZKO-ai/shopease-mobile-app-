import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, Image, Dimensions, Animated, FlatList,  } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/mockData';
import { ProductCard } from '../components/Card';
import { AddToCartButton, PressableScale } from '../components/Button';
import { AishaButton } from '../components/AishaButton';
import { SPACING, RADIUS, TYPOGRAPHY } from '../utils/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const ProductDetailScreen = ({ route, navigation }) => {
  const { colors, state, toggleFavorite, addToCart } = useApp();
  const { productId } = route.params;

  // Retrieve product details
  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];
  const isFavorite = state.favorites.includes(product.id);

  // States
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [readMore, setReadMore] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Animations
  const heartScale = useRef(new Animated.Value(1)).current;
  const qtyScale = useRef(new Animated.Value(1)).current;

  // Heart toggle with scale spring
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
      })
    ]).start();
  };

  // Quantity updates with text pulse/scale spring
  const updateQty = (val) => {
    const newQty = Math.max(1, quantity + val);
    if (newQty === quantity) return;

    setQuantity(newQty);
    
    // Scale count animation
    qtyScale.setValue(0.7);
    Animated.spring(qtyScale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  const handleAddToCart = () => {
    // Convert color hex back to friendly name
    const colorIdx = product.colors.indexOf(selectedColor);
    const colorName = (product.colorNames && product.colorNames[colorIdx]) || 'Default';
    addToCart(product, quantity, colorName, selectedSize || 'Standard');
  };

  const similarProducts = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id);

  const renderImageItem = ({ item }) => (
    <Image source={{ uri: item }} style={styles.galleryImage} resizeMode="cover" />
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header Row */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <PressableScale
          onPress={() => navigation.goBack()}
          style={[styles.headerBtn, { borderColor: colors.border }]}
        >
          <Ionicons name="chevron-back" size={22} color={colors.text} />
        </PressableScale>

        <Text style={[styles.headerTitle, { color: colors.text }]} numberOfLines={1}>
          Details
        </Text>

        <PressableScale
          onPress={handleFavoritePress}
          style={[styles.headerBtn, { borderColor: colors.border }]}
        >
          <Animated.View style={{ transform: [{ scale: heartScale }] }}>
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={22}
              color={isFavorite ? colors.secondary : colors.text}
            />
          </Animated.View>
        </PressableScale>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Product Images Gallery */}
        <View style={styles.galleryContainer}>
          <FlatList
            data={product.images}
            renderItem={renderImageItem}
            keyExtractor={(item, idx) => idx.toString()}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={(e) => {
              const slide = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
              if (slide !== activeImageIndex) {
                setActiveImageIndex(slide);
              }
            }}
            scrollEventThrottle={16}
          />
          {/* Dot Indicators */}
          <View style={styles.dotContainer}>
            {product.images.map((_, idx) => (
              <View
                key={idx}
                style={[
                  styles.galleryDot,
                  {
                    backgroundColor: idx === activeImageIndex ? colors.primary : 'rgba(0,0,0,0.2)',
                    width: idx === activeImageIndex ? 16 : 6,
                  }
                ]}
              />
            ))}
          </View>
        </View>

        {/* Product Info Block */}
        <View style={[styles.infoBlock, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
          <View style={styles.brandRow}>
            <Text style={[styles.brandText, { color: colors.textSecondary }]}>{product.brand}</Text>
            {product.discount > 0 && (
              <View style={[styles.discountBadge, { backgroundColor: colors.secondary }]}>
                <Text style={styles.discountText}>{product.discount}% OFF</Text>
              </View>
            )}
          </View>

          <Text style={[styles.productName, { color: colors.text }]}>{product.name}</Text>

          {/* Rating & Review Summary */}
          <View style={styles.ratingRow}>
            <View style={styles.starsContainer}>
              {Array.from({ length: 5 }).map((_, idx) => {
                const fill = idx + 1 <= Math.floor(product.rating);
                return (
                  <Ionicons
                    key={idx}
                    name={fill ? 'star' : 'star-outline'}
                    size={16}
                    color="#FBBF24"
                    style={{ marginRight: 2 }}
                  />
                );
              })}
            </View>
            <Text style={[styles.ratingVal, { color: colors.text }]}>{product.rating}</Text>
            <Text style={[styles.reviewCount, { color: colors.textSecondary }]}>({product.reviews} customer reviews)</Text>
          </View>

          {/* Price Block */}
          <View style={styles.priceContainer}>
            <Text style={[styles.price, { color: colors.primary }]}>${product.price.toFixed(2)}</Text>
            {product.originalPrice && (
              <Text style={styles.originalPrice}>${product.originalPrice.toFixed(2)}</Text>
            )}
          </View>

          {/* Color Selectors */}
          <Text style={[styles.sectionSubtitle, { color: colors.text }]}>Color</Text>
          <View style={styles.variantsRow}>
            {product.colors.map((color, idx) => {
              const isSelected = selectedColor === color;
              return (
                <PressableScale
                  key={color}
                  onPress={() => setSelectedColor(color)}
                  style={[
                    styles.colorCircleOuter,
                    { borderColor: isSelected ? colors.primary : 'transparent' }
                  ]}
                >
                  <View style={[styles.colorCircleInner, { backgroundColor: color }]} />
                </PressableScale>
              );
            })}
          </View>

          {/* Size Selectors */}
          {product.sizes && product.sizes.length > 0 && product.sizes[0] !== 'Standard' && (
            <View>
              <Text style={[styles.sectionSubtitle, { color: colors.text }]}>Size</Text>
              <View style={styles.variantsRow}>
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <PressableScale
                      key={size}
                      onPress={() => setSelectedSize(size)}
                      style={[
                        styles.sizeBtn,
                        {
                          backgroundColor: isSelected ? colors.primary : colors.background,
                          borderColor: isSelected ? colors.primary : colors.border,
                        }
                      ]}
                    >
                      <Text style={{ color: isSelected ? '#FFFFFF' : colors.text, fontWeight: '700' }}>
                        {size}
                      </Text>
                    </PressableScale>
                  );
                })}
              </View>
            </View>
          )}

          {/* Quantity Selector */}
          <View style={styles.quantitySection}>
            <Text style={[styles.sectionSubtitle, { color: colors.text, marginBottom: 0 }]}>Quantity</Text>
            <View style={[styles.qtyRow, { borderColor: colors.border, backgroundColor: colors.background }]}>
              <PressableScale onPress={() => updateQty(-1)} style={styles.qtyBtn}>
                <Ionicons name="remove" size={18} color={colors.text} />
              </PressableScale>
              <Animated.Text style={[styles.qtyText, { color: colors.text, transform: [{ scale: qtyScale }] }]}>
                {quantity}
              </Animated.Text>
              <PressableScale onPress={() => updateQty(1)} style={styles.qtyBtn}>
                <Ionicons name="add" size={18} color={colors.text} />
              </PressableScale>
            </View>
          </View>

          {/* Expandable Description */}
          <Text style={[styles.sectionSubtitle, { color: colors.text }]}>Description</Text>
          <Text style={[styles.description, { color: colors.textSecondary }]} numberOfLines={readMore ? undefined : 3}>
            {product.description}
          </Text>
          <PressableScale onPress={() => setReadMore(!readMore)} style={styles.readMoreBtn}>
            <Text style={{ color: colors.primary, fontWeight: '700' }}>
              {readMore ? 'Read Less' : 'Read More'}
            </Text>
          </PressableScale>

          {/* Customer Reviews Section */}
          <Text style={[styles.sectionSubtitle, { color: colors.text, marginTop: SPACING.lg }]}>Reviews</Text>
          {[
            { id: 'r1', name: 'Alex Johnson', rating: 5, comment: 'Absolutely amazing quality! Highly recommend.', date: '2026-05-12' },
            { id: 'r2', name: 'Sarah Miller', rating: 4, comment: 'Very comfortable and works perfectly. Worth the price.', date: '2026-06-01' },
            { id: 'r3', name: 'Michael S.', rating: 5, comment: 'Excellent customer service and lightning fast delivery!', date: '2026-06-10' }
          ].map((rev) => (
            <View key={rev.id} style={[styles.reviewItem, { borderBottomColor: colors.border }]}>
              <View style={styles.reviewHeader}>
                <Text style={[styles.reviewAuthor, { color: colors.text }]}>{rev.name}</Text>
                <Text style={[styles.reviewDate, { color: colors.textSecondary }]}>{rev.date}</Text>
              </View>
              <View style={styles.reviewStars}>
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Ionicons
                    key={idx}
                    name={idx < rev.rating ? 'star' : 'star-outline'}
                    size={12}
                    color="#FBBF24"
                    style={{ marginRight: 1 }}
                  />
                ))}
              </View>
              <Text style={[styles.reviewComment, { color: colors.textSecondary }]}>{rev.comment}</Text>
            </View>
          ))}

          {/* Similar Products */}
          {similarProducts.length > 0 && (
            <View style={{ marginTop: SPACING.lg }}>
              <Text style={[styles.sectionSubtitle, { color: colors.text }]}>Similar Products</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.similarScroll}>
                {similarProducts.map((simProduct) => (
                  <View key={simProduct.id} style={{ width: 150, marginRight: SPACING.md }}>
                    <ProductCard
                      product={simProduct}
                      onPress={() => {
                        navigation.push('ProductDetail', { productId: simProduct.id });
                      }}
                    />
                  </View>
                ))}
              </ScrollView>
            </View>
          )}
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Sticky Buy Now / Add to Cart bottom bar */}
      <View style={[styles.stickyBottomBar, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <View style={styles.stickyContent}>
          {/* Morphing Add to Cart button */}
          <AddToCartButton onPress={handleAddToCart} />
        </View>
        <AishaButton />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  headerBtn: {
    width: 38,
    height: 38,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    flexGrow: 1,
  },
  galleryContainer: {
    height: 300,
    position: 'relative',
    backgroundColor: '#FFFFFF',
  },
  galleryImage: {
    width: SCREEN_WIDTH,
    height: 300,
  },
  dotContainer: {
    position: 'absolute',
    bottom: 15,
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
  },
  galleryDot: {
    height: 6,
    borderRadius: 3,
    marginHorizontal: 3,
  },
  infoBlock: {
    padding: SPACING.lg,
    borderTopLeftRadius: RADIUS.lg,
    borderTopRightRadius: RADIUS.lg,
    marginTop: -RADIUS.md,
    borderTopWidth: 1,
  },
  brandRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  brandText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  discountBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.sm,
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  productName: {
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 28,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  starsContainer: {
    flexDirection: 'row',
  },
  ratingVal: {
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 6,
  },
  reviewCount: {
    fontSize: 12,
    marginLeft: 4,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SPACING.md,
  },
  price: {
    fontSize: 24,
    fontWeight: '800',
  },
  originalPrice: {
    fontSize: 16,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
    marginLeft: SPACING.md,
  },
  sectionSubtitle: {
    fontSize: 15,
    fontWeight: '700',
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
  },
  variantsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  colorCircleOuter: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  colorCircleInner: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
  sizeBtn: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.sm,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  quantitySection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.lg,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: RADIUS.sm,
    overflow: 'hidden',
  },
  qtyBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    width: 35,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '700',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  readMoreBtn: {
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  reviewItem: {
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  reviewAuthor: {
    fontSize: 13,
    fontWeight: '700',
  },
  reviewDate: {
    fontSize: 11,
  },
  reviewStars: {
    flexDirection: 'row',
    marginVertical: 4,
  },
  reviewComment: {
    fontSize: 13,
    lineHeight: 18,
  },
  similarScroll: {
    paddingVertical: SPACING.xs,
  },
  stickyBottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    borderTopWidth: 1,
    paddingHorizontal: SPACING.lg,
    justifyContent: 'center',
    zIndex: 99,
  },
  stickyContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  }
});
