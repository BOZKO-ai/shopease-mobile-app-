import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, View, FlatList, Image, Animated,  } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/mockData';
import { Header } from '../components/Header';
import { PressableScale, PrimaryButton } from '../components/Button';
import { SPACING, RADIUS, TYPOGRAPHY } from '../utils/theme';

export const WishlistScreen = ({ navigation }) => {
  const { colors, state, toggleFavorite, addToCart } = useApp();
  
  // Filter products that are favorited
  const favoriteProducts = PRODUCTS.filter((p) => state.favorites.includes(p.id));

  // Pulse animation for empty state heart
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (favoriteProducts.length === 0) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.25,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          })
        ])
      ).start();
    }
  }, [favoriteProducts]);

  const handleMoveToCart = (product) => {
    // Add to cart with default options — colorNames may not exist on all products
    const colorName = (product.colorNames && product.colorNames[0]) || 'Default';
    const sizeName = (product.sizes && product.sizes[0]) || 'Standard';
    addToCart(product, 1, colorName, sizeName);
    // Remove from wishlist
    toggleFavorite(product.id);
  };

  const renderItem = ({ item }) => (
    <View style={[styles.itemRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Image source={{ uri: item.images[0] }} style={styles.itemImage} />
      
      <View style={styles.itemInfo}>
        <Text style={[styles.brand, { color: colors.textSecondary }]}>{item.brand}</Text>
        <Text style={[styles.itemName, { color: colors.text }]} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={[styles.itemPrice, { color: colors.primary }]}>
          ${item.price.toFixed(2)}
        </Text>
      </View>

      <View style={styles.actionsCol}>
        {/* Remove Button */}
        <PressableScale onPress={() => toggleFavorite(item.id)} style={styles.removeBtn}>
          <Ionicons name="trash-outline" size={18} color={colors.secondary} />
        </PressableScale>

        {/* Move to Cart Button */}
        <PressableScale
          onPress={() => handleMoveToCart(item)}
          style={[styles.moveBtn, { backgroundColor: colors.primary }]}
        >
          <Ionicons name="cart-outline" size={14} color="#FFFFFF" style={{ marginRight: 4 }} />
          <Text style={styles.moveBtnText}>Move</Text>
        </PressableScale>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="My Wishlist" />

      {favoriteProducts.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Animated.View style={{ transform: [{ scale: pulseAnim }], marginBottom: SPACING.lg }}>
            <Ionicons name="heart" size={80} color={colors.secondary} />
          </Animated.View>
          <Text style={[styles.emptyText, { color: colors.text }]}>Save items you love</Text>
          <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
            Tap the heart icon on any product to save it here for later.
          </Text>
          <PrimaryButton
            title="Explore Products"
            onPress={() => navigation.navigate('HomeStack')}
            style={styles.exploreBtn}
          />
        </View>
      ) : (
        <FlatList
          data={favoriteProducts}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={<View style={{ height: 100 }} />}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    marginBottom: SPACING.sm,
  },
  itemImage: {
    width: 75,
    height: 75,
    borderRadius: RADIUS.sm,
    backgroundColor: '#F3F4F6',
  },
  itemInfo: {
    flex: 1,
    marginLeft: SPACING.md,
    justifyContent: 'center',
  },
  brand: {
    fontSize: 10,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  itemName: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: 2,
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '800',
    marginTop: 4,
  },
  actionsCol: {
    height: 75,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  removeBtn: {
    padding: 2,
  },
  moveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: RADIUS.sm,
  },
  moveBtnText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xxxl,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 8,
  },
  emptySub: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  exploreBtn: {
    marginTop: SPACING.xxl,
    width: 200,
  }
});
