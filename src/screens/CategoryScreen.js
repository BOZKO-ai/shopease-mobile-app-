import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, FlatList, RefreshControl, Animated, Pressable,  } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { PRODUCTS, CATEGORIES } from '../data/mockData';
import { ProductCard } from '../components/Card';
import { PressableScale } from '../components/Button';
import { Header } from '../components/Header';
import { AishaButton } from '../components/AishaButton';
import { SPACING, RADIUS, TYPOGRAPHY } from '../utils/theme';

export const CategoryScreen = ({ route, navigation }) => {
  const { colors } = useApp();
  const categoryId = route?.params?.categoryId || 'all';

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [sortBy, setSortBy] = useState('popularity'); // popularity, priceLowHigh, priceHighLow, rating
  const [showSortOptions, setShowSortOptions] = useState(false);
  const [activeFilters, setActiveFilters] = useState([]); // List of active filters to display as tags

  // Shimmer pulse animation value
  const shimmerValue = useRef(new Animated.Value(0.3)).current;

  // Pulse animation looping
  useEffect(() => {
    if (loading) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(shimmerValue, {
            toValue: 0.8,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(shimmerValue, {
            toValue: 0.3,
            duration: 800,
            useNativeDriver: true,
          })
        ])
      ).start();
    }
  }, [loading]);

  // Simulate loading on mount
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, [categoryId]);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  // Get products filtered by category
  let categoryProducts = categoryId === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category.toLowerCase() === categoryId.toLowerCase());

  // Apply sorting
  if (sortBy === 'popularity') {
    // Treat featured as most popular, then review count
    categoryProducts = [...categoryProducts].sort((a, b) => b.reviews - a.reviews);
  } else if (sortBy === 'priceLowHigh') {
    categoryProducts = [...categoryProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'priceHighLow') {
    categoryProducts = [...categoryProducts].sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    categoryProducts = [...categoryProducts].sort((a, b) => b.rating - a.rating);
  }

  const categoryName = CATEGORIES.find((c) => c.id === categoryId)?.name || 'Products';

  const sortLabels = {
    popularity: 'Popularity',
    priceLowHigh: 'Price: Low to High',
    priceHighLow: 'Price: High to Low',
    rating: 'Customer Rating'
  };

  const selectSort = (type) => {
    setSortBy(type);
    setShowSortOptions(false);
  };

  // Skeleton Loader Card component
  const renderSkeletonCard = () => (
    <View style={[styles.skeletonCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Animated.View style={[styles.skeletonImage, { opacity: shimmerValue }]} />
      <View style={styles.skeletonInfo}>
        <Animated.View style={[styles.skeletonLine, { width: '40%', opacity: shimmerValue }]} />
        <Animated.View style={[styles.skeletonLine, { width: '80%', height: 16, marginTop: SPACING.sm, opacity: shimmerValue }]} />
        <Animated.View style={[styles.skeletonLine, { width: '50%', marginTop: SPACING.md, opacity: shimmerValue }]} />
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title={categoryName} showBack />

      {/* Sorting bar */}
      <View style={[styles.sortBar, { borderBottomColor: colors.border }]}>
        <Text style={[styles.productCount, { color: colors.textSecondary }]}>
          {categoryProducts.length} Products found
        </Text>
        
        <PressableScale
          onPress={() => setShowSortOptions(!showSortOptions)}
          style={[styles.sortDropdownBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <Text style={[styles.sortBtnText, { color: colors.text }]}>Sort: {sortLabels[sortBy]}</Text>
          <Ionicons name="chevron-down" size={16} color={colors.text} style={{ marginLeft: 4 }} />
        </PressableScale>
      </View>

      {/* Sort options drawer overlay */}
      {showSortOptions && (
        <View style={[styles.sortOptionsContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {Object.keys(sortLabels).map((key) => (
            <Pressable
              key={key}
              onPress={() => selectSort(key)}
              style={[
                styles.sortOptionRow,
                {
                  borderBottomColor: colors.border,
                  backgroundColor: sortBy === key ? colors.primary + '11' : 'transparent',
                }
              ]}
            >
              <Text style={{ color: sortBy === key ? colors.primary : colors.text, fontWeight: sortBy === key ? '700' : '400' }}>
                {sortLabels[key]}
              </Text>
              {sortBy === key && <Ionicons name="checkmark" size={18} color={colors.primary} />}
            </Pressable>
          ))}
        </View>
      )}

      {/* Product List */}
      {loading ? (
        <View style={styles.skeletonGrid}>
          {Array.from({ length: 6 }).map((_, idx) => (
            <View key={idx} style={styles.gridItem}>
              {renderSkeletonCard()}
            </View>
          ))}
        </View>
      ) : (
        <FlatList
          showsVerticalScrollIndicator={false}
          data={categoryProducts}
          renderItem={({ item }) => (
            <View style={styles.gridItem}>
              <ProductCard
                product={item}
                onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
              />
            </View>
          )}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.columnWrapper}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor={colors.primary} />
          }
        />
      )}
      <AishaButton />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  sortBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
  },
  productCount: {
    fontSize: 12,
    fontWeight: '500',
  },
  sortDropdownBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
  },
  sortBtnText: {
    fontSize: 12,
    fontWeight: '600',
  },
  sortOptionsContainer: {
    position: 'absolute',
    top: 110,
    right: SPACING.lg,
    zIndex: 100,
    width: 200,
    borderWidth: 1,
    borderRadius: RADIUS.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  sortOptionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderBottomWidth: 1,
  },
  listContent: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
    paddingBottom: 50,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '49%',
    marginBottom: SPACING.xs,
  },
  skeletonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
  },
  skeletonCard: {
    flex: 1,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    margin: SPACING.xs,
    overflow: 'hidden',
    height: 250,
  },
  skeletonImage: {
    height: 150,
    backgroundColor: '#E5E7EB',
  },
  skeletonInfo: {
    padding: SPACING.sm,
  },
  skeletonLine: {
    height: 12,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
  }
});
