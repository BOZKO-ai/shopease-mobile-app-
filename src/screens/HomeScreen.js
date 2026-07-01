import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  FlatList,
  Dimensions,
  Image,
  Animated,
  StatusBar,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '../context/AppContext';
import { PRODUCTS, BANNERS } from '../data/mockData';
import { CategorySelector } from '../components/CategorySelector';
import { ProductCard } from '../components/Card';
import { PressableScale } from '../components/Button';
import { AishaButton } from '../components/AishaButton';
import { SPACING, RADIUS, TYPOGRAPHY } from '../utils/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CAROUSEL_WIDTH = SCREEN_WIDTH - SPACING.lg * 2;

export const HomeScreen = ({ navigation }) => {
  const { colors, state } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [countdown, setCountdown] = useState({ hours: 8, minutes: 45, seconds: 12 });

  // Scroll animations
  const scrollY = useRef(new Animated.Value(0)).current;

  // Banner carousel refs & state
  const [bannerIndex, setBannerIndex] = useState(0);
  const bannerListRef = useRef(null);
  const bannerScrollX = useRef(new Animated.Value(0)).current;

  // Countdown timer tick
  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => {
        let s = prev.seconds - 1;
        let m = prev.minutes;
        let h = prev.hours;

        if (s < 0) {
          s = 59;
          m -= 1;
        }
        if (m < 0) {
          m = 59;
          h -= 1;
        }
        if (h < 0) {
          clearInterval(interval);
          return { hours: 0, minutes: 0, seconds: 0 };
        }
        return { hours: h, minutes: m, seconds: s };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Banner auto-scroll
  useEffect(() => {
    const timer = setInterval(() => {
      let nextIndex = (bannerIndex + 1) % BANNERS.length;
      setBannerIndex(nextIndex);
      if (bannerListRef.current) {
        bannerListRef.current.scrollToIndex({
          index: nextIndex,
          animated: true,
        });
      }
    }, 4000);

    return () => clearInterval(timer);
  }, [bannerIndex]);

  const handleBannerScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { x: bannerScrollX } } }],
    { useNativeDriver: false }
  );

  const onBannerViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems && viewableItems.length > 0) {
      setBannerIndex(viewableItems[0].index);
    }
  }).current;

  const bannerViewabilityConfig = useRef({
    viewAreaCoveragePercentThreshold: 50,
  }).current;

  // Filter products based on active category
  const filteredProducts = selectedCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());

  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured);
  const flashSaleProducts = PRODUCTS.filter((p) => p.isFlashSale);

  const formatNumber = (num) => String(num).padStart(2, '0');

  const cartCount = state.cart.reduce((acc, item) => acc + item.quantity, 0);

  const renderBannerItem = ({ item }) => (
    <View style={[styles.bannerContainer, { width: CAROUSEL_WIDTH }]}>
      <LinearGradient
        colors={[item.colorStart, item.colorEnd]}
        style={styles.bannerGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.bannerContent}>
          <Text style={styles.bannerTitle}>{item.title}</Text>
          <Text style={styles.bannerSubtitle}>{item.subtitle}</Text>
          <PressableScale
            style={styles.bannerBtn}
            onPress={() => {
              setSelectedCategory(item.category);
            }}
          >
            <Text style={[styles.bannerBtnText, { color: item.colorStart }]}>
              {item.buttonText}
            </Text>
          </PressableScale>
        </View>
        <Ionicons name={item.category === 'fashion' ? 'shirt-outline' : item.category === 'electronics' ? 'hardware-chip-outline' : 'home-outline'} size={100} color="rgba(255,255,255,0.15)" style={styles.bannerBgIcon} />
      </LinearGradient>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top', 'left', 'right']}>
      <StatusBar barStyle={state.theme === 'dark' ? 'light-content' : 'dark-content'} />
      
      {/* Floating Dynamic Header */}
      <View style={styles.header}>
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            {
              backgroundColor: colors.background,
              opacity: scrollY.interpolate({
                inputRange: [0, 50],
                outputRange: [0, 0.98],
                extrapolate: 'clamp',
              }),
              borderBottomWidth: scrollY.interpolate({
                inputRange: [0, 50],
                outputRange: [0, 1],
                extrapolate: 'clamp',
              }),
              borderBottomColor: colors.border,
            },
          ]}
        />
        <View style={styles.headerContent}>
          <View>
            <Text style={[styles.greeting, { color: colors.textSecondary }]}>
              Good Morning 👋
            </Text>
            <Text style={[styles.username, { color: colors.text }]}>
              {state.user ? state.user.name : 'ShopEase Guest'}
            </Text>
          </View>
          
          <PressableScale
            onPress={() => navigation.navigate('Cart')}
            style={[styles.headerIconBtn, { borderColor: colors.border, backgroundColor: colors.card }]}
          >
            <Ionicons name="cart-outline" size={24} color={colors.text} />
            {cartCount > 0 && (
              <View style={[styles.badge, { backgroundColor: colors.secondary }]}>
                <Text style={styles.badgeText}>{cartCount}</Text>
              </View>
            )}
          </PressableScale>
        </View>
      </View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        {/* Animated Focus Glow Search Bar Wrapper */}
        <PressableScale
          onPress={() => navigation.navigate('SearchStack')}
          activeScale={0.98}
          style={[
            styles.searchBar,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            }
          ]}
        >
          <Ionicons name="search-outline" size={20} color={colors.textSecondary} style={{ marginRight: SPACING.sm }} />
          <Text style={{ color: colors.textSecondary, fontSize: 14 }}>Search products, brands...</Text>
        </PressableScale>

        {/* Banner Carousel */}
        <View style={styles.carouselContainer}>
          <FlatList
            ref={bannerListRef}
            data={BANNERS}
            renderItem={renderBannerItem}
            keyExtractor={(item) => item.id}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={handleBannerScroll}
            onViewableItemsChanged={onBannerViewableItemsChanged}
            viewabilityConfig={bannerViewabilityConfig}
            scrollEventThrottle={16}
            snapToInterval={CAROUSEL_WIDTH}
            decelerationRate="fast"
          />
          
          {/* Carousel dots */}
          <View style={styles.carouselDotsContainer}>
            {BANNERS.map((_, index) => {
              const isActive = index === bannerIndex;
              return (
                <View
                  key={index}
                  style={[
                    styles.carouselDot,
                    {
                      width: isActive ? 16 : 6,
                      backgroundColor: isActive ? '#FFFFFF' : 'rgba(255, 255, 255, 0.4)',
                    }
                  ]}
                />
              );
            })}
          </View>
        </View>

        {/* Categories Chip Selector */}
        <CategorySelector
          selectedCategory={selectedCategory}
          onSelectCategory={(category) => setSelectedCategory(category)}
        />

        {/* Live Countdown Flash Sale Section */}
        <View style={styles.flashSaleHeader}>
          <View style={styles.flashSaleTitleCol}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Flash Sale ⚡</Text>
            <View style={styles.timerContainer}>
              <View style={[styles.timeBox, { backgroundColor: colors.primary }]}>
                <Text style={styles.timeText}>{formatNumber(countdown.hours)}</Text>
              </View>
              <Text style={[styles.timerColon, { color: colors.primary }]}>:</Text>
              <View style={[styles.timeBox, { backgroundColor: colors.primary }]}>
                <Text style={styles.timeText}>{formatNumber(countdown.minutes)}</Text>
              </View>
              <Text style={[styles.timerColon, { color: colors.primary }]}>:</Text>
              <View style={[styles.timeBox, { backgroundColor: colors.primary }]}>
                <Text style={styles.timeText}>{formatNumber(countdown.seconds)}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Horizontal Featured / Flash Sale products */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.featuredScroll}
        >
          {flashSaleProducts.map((product) => (
            <View key={product.id} style={{ width: 170, marginRight: SPACING.md }}>
              <ProductCard
                product={product}
                onPress={() => navigation.navigate('ProductDetail', { productId: product.id })}
              />
            </View>
          ))}
        </ScrollView>

        {/* Vertical all products grid */}
        <View style={styles.gridHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {selectedCategory === 'all' ? 'All Products' : `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}`}
          </Text>
        </View>

        <View style={styles.productsGrid}>
          {filteredProducts.map((product) => (
            <View key={product.id} style={styles.gridItem}>
              <ProductCard
                product={product}
                onPress={() => navigation.navigate('ProductDetail', { productId: product.id })}
              />
            </View>
          ))}
        </View>
        
        {/* Extra spacing bottom so floating bar doesn't overlay product */}
        <View style={{ height: 100 }} />
      </Animated.ScrollView>

      {/* Floating AI Assistant Button */}
      <AishaButton />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 70,
    zIndex: 100,
  },
  headerContent: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
  },
  greeting: {
    fontSize: 12,
    fontWeight: '500',
  },
  username: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 2,
  },
  headerIconBtn: {
    width: 42,
    height: 42,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },
  scrollContent: {
    paddingTop: 80,
    paddingBottom: SPACING.md,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    marginHorizontal: SPACING.lg,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.lg,
  },
  carouselContainer: {
    marginHorizontal: SPACING.lg,
    height: 160,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: SPACING.md,
  },
  bannerContainer: {
    height: '100%',
  },
  bannerGradient: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: SPACING.lg,
    alignItems: 'center',
  },
  bannerContent: {
    flex: 1,
    zIndex: 2,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  bannerSubtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    marginTop: 4,
    marginBottom: SPACING.md,
  },
  bannerBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.sm,
    alignSelf: 'flex-start',
  },
  bannerBtnText: {
    fontSize: 11,
    fontWeight: '700',
  },
  bannerBgIcon: {
    position: 'absolute',
    right: -10,
    bottom: -20,
    transform: [{ rotate: '-15deg' }],
  },
  carouselDotsContainer: {
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  carouselDot: {
    height: 6,
    borderRadius: 3,
    marginHorizontal: 3,
  },
  flashSaleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
  },
  flashSaleTitleCol: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeBox: {
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 4,
  },
  timeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  timerColon: {
    fontSize: 12,
    fontWeight: '800',
    marginHorizontal: 3,
  },
  featuredScroll: {
    paddingLeft: SPACING.lg,
    paddingRight: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  gridHeader: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.xl,
    marginBottom: SPACING.sm,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING.md,
  },
  gridItem: {
    width: '50%',
    padding: 2,
  }
});
