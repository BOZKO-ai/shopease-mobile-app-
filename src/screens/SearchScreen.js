import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, Modal, Animated, Dimensions, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { PRODUCTS, CATEGORIES } from '../data/mockData';
import { ProductCard } from '../components/Card';
import { PressableScale, PrimaryButton } from '../components/Button';
import { AishaButton } from '../components/AishaButton';
import { SPACING, RADIUS, TYPOGRAPHY } from '../utils/theme';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const POPULAR_SEARCHES = ['Headphones', 'Denim Jacket', 'Espresso Maker', 'Running Shoes', 'Silk Sheets'];

export const SearchScreen = ({ navigation }) => {
  const { colors } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState(['Watch', 'Fitness Tracker', 'Glow Face Serum']);
  const [isFocused, setIsFocused] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Filter criteria states
  const [tempCategory, setTempCategory] = useState('all');
  const [tempPriceRange, setTempPriceRange] = useState('all'); // all, under50, 50to150, over150
  const [tempRating, setTempRating] = useState('all'); // all, 4.5plus, 4plus

  const [activeCategory, setActiveCategory] = useState('all');
  const [activePriceRange, setActivePriceRange] = useState('all');
  const [activeRating, setActiveRating] = useState('all');

  // Animations
  const searchBarWidth = useRef(new Animated.Value(1)).current; // For width animation
  const sheetTranslateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;

  // Filter Sheet Animations
  useEffect(() => {
    if (showFilters) {
      Animated.parallel([
        Animated.spring(sheetTranslateY, {
          toValue: 0,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(backdropOpacity, {
          toValue: 0.5,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(sheetTranslateY, {
          toValue: SCREEN_HEIGHT,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(backdropOpacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [showFilters]);

  // Live filtered products
  const filteredProducts = PRODUCTS.filter((product) => {
    // 1. Search text filter
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    // 2. Category filter
    if (activeCategory !== 'all' && product.category.toLowerCase() !== activeCategory.toLowerCase()) {
      return false;
    }

    // 3. Price range filter
    if (activePriceRange !== 'all') {
      if (activePriceRange === 'under50' && product.price >= 50) return false;
      if (activePriceRange === '50to150' && (product.price < 50 || product.price > 150)) return false;
      if (activePriceRange === 'over150' && product.price <= 150) return false;
    }

    // 4. Rating filter
    if (activeRating !== 'all') {
      if (activeRating === '4.5plus' && product.rating < 4.5) return false;
      if (activeRating === '4plus' && product.rating < 4.0) return false;
    }

    return true;
  });

  const handleSearchSubmit = () => {
    if (searchQuery.trim() && !recentSearches.includes(searchQuery.trim())) {
      setRecentSearches([searchQuery.trim(), ...recentSearches.slice(0, 4)]);
    }
  };

  const selectRecentSearch = (query) => {
    setSearchQuery(query);
    handleSearchSubmit();
  };

  const removeRecentSearch = (indexToRemove) => {
    setRecentSearches(recentSearches.filter((_, idx) => idx !== indexToRemove));
  };

  const applyFilters = () => {
    setActiveCategory(tempCategory);
    setActivePriceRange(tempPriceRange);
    setActiveRating(tempRating);
    setShowFilters(false);
  };

  const resetFilters = () => {
    setTempCategory('all');
    setTempPriceRange('all');
    setTempRating('all');
    setActiveCategory('all');
    setActivePriceRange('all');
    setActiveRating('all');
    setShowFilters(false);
  };

  const closeFilters = () => {
    // Revert temp choices to current active choices
    setTempCategory(activeCategory);
    setTempPriceRange(activePriceRange);
    setTempRating(activeRating);
    setShowFilters(false);
  };

  const activeFiltersCount = 
    (activeCategory !== 'all' ? 1 : 0) +
    (activePriceRange !== 'all' ? 1 : 0) +
    (activeRating !== 'all' ? 1 : 0);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Search Bar Row */}
      <View style={styles.header}>
        <View style={[styles.searchWrapper, { backgroundColor: colors.card, borderColor: isFocused ? colors.primary : colors.border }]}>
          <Ionicons name="search" size={20} color={isFocused ? colors.primary : colors.textSecondary} />
          <TextInput
            placeholder="Search products..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onSubmitEditing={handleSearchSubmit}
            style={[styles.searchInput, { color: colors.text }]}
          />
          {searchQuery.length > 0 && (
            <PressableScale onPress={() => setSearchQuery('')} activeScale={0.8}>
              <Ionicons name="close-circle" size={18} color={colors.textSecondary} />
            </PressableScale>
          )}
        </View>

        <PressableScale
          onPress={() => setShowFilters(true)}
          style={[styles.filterBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <Ionicons name="options-outline" size={20} color={colors.text} />
          {activeFiltersCount > 0 && (
            <View style={[styles.filterBadge, { backgroundColor: colors.primary }]} />
          )}
        </PressableScale>
      </View>

      {/* Main Content Area */}
      {searchQuery.length === 0 ? (
        <ScrollView contentContainerStyle={styles.metaContent} keyboardShouldPersistTaps="handled">
          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Searches</Text>
              <View style={styles.recentContainer}>
                {recentSearches.map((search, idx) => (
                  <View key={idx} style={[styles.recentChip, { backgroundColor: colors.card, borderColor: colors.border }]}>
                    <Pressable onPress={() => selectRecentSearch(search)}>
                      <Text style={[styles.recentChipText, { color: colors.text }]}>{search}</Text>
                    </Pressable>
                    <PressableScale onPress={() => removeRecentSearch(idx)} style={styles.recentChipDelete}>
                      <Ionicons name="close" size={14} color={colors.textSecondary} />
                    </PressableScale>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Popular Searches */}
          <View style={[styles.section, { marginTop: SPACING.lg }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Popular Searches</Text>
            <View style={styles.recentContainer}>
              {POPULAR_SEARCHES.map((search, idx) => (
                <PressableScale
                  key={idx}
                  onPress={() => selectRecentSearch(search)}
                  style={[styles.popularChip, { backgroundColor: colors.card, borderColor: colors.border }]}
                >
                  <Text style={[styles.popularChipText, { color: colors.text }]}>{search}</Text>
                </PressableScale>
              ))}
            </View>
          </View>
        </ScrollView>
      ) : (
        /* Search Results Grid */
        <FlatList
          showsVerticalScrollIndicator={false}
          data={filteredProducts}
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
          contentContainerStyle={styles.resultsGrid}
          columnWrapperStyle={styles.columnWrapper}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>🔍</Text>
              <Text style={[styles.emptyText, { color: colors.text }]}>No Results Found</Text>
              <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
                We couldn't find anything matching "{searchQuery}". Try different keywords.
              </Text>
            </View>
          }
        />
      )}

      {/* Sliding Filter Bottom Sheet */}
      <Modal transparent visible={showFilters} animationType="none" onRequestClose={closeFilters}>
        <View style={styles.modalContainer}>
          {/* Backdrop */}
          <TouchableBackdrop opacity={backdropOpacity} onPress={closeFilters} />

          {/* Bottom Sheet Container */}
          <Animated.View
            style={[
              styles.bottomSheet,
              {
                backgroundColor: colors.card,
                transform: [{ translateY: sheetTranslateY }],
              }
            ]}
          >
            {/* Sheet Header */}
            <View style={styles.sheetHeader}>
              <Text style={[styles.sheetTitle, { color: colors.text }]}>Filters</Text>
              <PressableScale onPress={resetFilters} style={styles.resetBtn}>
                <Text style={{ color: colors.secondary, fontWeight: '600' }}>Reset</Text>
              </PressableScale>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.sheetContent}>
              {/* Category Filter */}
              <Text style={[styles.filterGroupTitle, { color: colors.text }]}>Category</Text>
              <View style={styles.radioGroup}>
                {CATEGORIES.map((cat) => (
                  <PressableScale
                    key={cat.id}
                    onPress={() => setTempCategory(cat.id)}
                    style={[
                      styles.filterTag,
                      {
                        backgroundColor: tempCategory === cat.id ? colors.primary : colors.background,
                        borderColor: tempCategory === cat.id ? colors.primary : colors.border,
                      }
                    ]}
                  >
                    <Text style={{ color: tempCategory === cat.id ? '#FFFFFF' : colors.text }}>
                      {cat.name}
                    </Text>
                  </PressableScale>
                ))}
              </View>

              {/* Price Filter */}
              <Text style={[styles.filterGroupTitle, { color: colors.text, marginTop: SPACING.lg }]}>Price Range</Text>
              <View style={styles.radioGroup}>
                {[
                  { id: 'all', label: 'All' },
                  { id: 'under50', label: 'Under $50' },
                  { id: '50to150', label: '$50 to $150' },
                  { id: 'over150', label: 'Over $150' }
                ].map((range) => (
                  <PressableScale
                    key={range.id}
                    onPress={() => setTempPriceRange(range.id)}
                    style={[
                      styles.filterTag,
                      {
                        backgroundColor: tempPriceRange === range.id ? colors.primary : colors.background,
                        borderColor: tempPriceRange === range.id ? colors.primary : colors.border,
                      }
                    ]}
                  >
                    <Text style={{ color: tempPriceRange === range.id ? '#FFFFFF' : colors.text }}>
                      {range.label}
                    </Text>
                  </PressableScale>
                ))}
              </View>

              {/* Rating Filter */}
              <Text style={[styles.filterGroupTitle, { color: colors.text, marginTop: SPACING.lg }]}>Rating</Text>
              <View style={styles.radioGroup}>
                {[
                  { id: 'all', label: 'All' },
                  { id: '4plus', label: '⭐ 4.0 & Up' },
                  { id: '4.5plus', label: '⭐ 4.5 & Up' }
                ].map((rate) => (
                  <PressableScale
                    key={rate.id}
                    onPress={() => setTempRating(rate.id)}
                    style={[
                      styles.filterTag,
                      {
                        backgroundColor: tempRating === rate.id ? colors.primary : colors.background,
                        borderColor: tempRating === rate.id ? colors.primary : colors.border,
                      }
                    ]}
                  >
                    <Text style={{ color: tempRating === rate.id ? '#FFFFFF' : colors.text }}>
                      {rate.label}
                    </Text>
                  </PressableScale>
                ))}
              </View>
            </ScrollView>

            {/* Action Bar */}
            <View style={styles.sheetFooter}>
              <PrimaryButton title="Apply Filters" onPress={applyFilters} />
            </View>
          </Animated.View>
        </View>
      </Modal>
      <AishaButton />
    </SafeAreaView>
  );
};

const TouchableBackdrop = ({ opacity, onPress }) => {
  return (
    <Pressable style={StyleSheet.absoluteFill} onPress={onPress}>
      <Animated.View style={[styles.backdrop, { opacity }]} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.md,
  },
  searchWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderWidth: 1.5,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    marginRight: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    marginLeft: SPACING.sm,
    padding: 0,
    height: '100%',
  },
  filterBtn: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  filterBadge: {
    position: 'absolute',
    top: 3,
    right: 3,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  metaContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
  },
  section: {
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: SPACING.md,
  },
  recentContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  recentChip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    paddingLeft: SPACING.md,
    paddingRight: SPACING.xs,
    paddingVertical: 5,
    marginRight: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  recentChipText: {
    fontSize: 13,
  },
  recentChipDelete: {
    marginLeft: 4,
    padding: 2,
  },
  popularChip: {
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    marginRight: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  popularChipText: {
    fontSize: 13,
    fontWeight: '500',
  },
  resultsGrid: {
    paddingHorizontal: SPACING.md,
    paddingBottom: 100,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '49%',
    marginBottom: SPACING.xs,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
    paddingHorizontal: SPACING.xxxl,
  },
  emptyEmoji: {
    fontSize: 60,
    marginBottom: SPACING.md,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  emptySub: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    flex: 1,
    backgroundColor: '#000000',
  },
  bottomSheet: {
    borderTopLeftRadius: RADIUS.lg,
    borderTopRightRadius: RADIUS.lg,
    paddingBottom: SPACING.huge,
    maxHeight: '80%',
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xl,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  resetBtn: {
    paddingVertical: 4,
  },
  sheetContent: {
    padding: SPACING.lg,
  },
  filterGroupTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: SPACING.md,
  },
  radioGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  filterTag: {
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 7,
    marginRight: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  sheetFooter: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  }
});
