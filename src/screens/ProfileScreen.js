import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, Switch,  } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '../context/AppContext';
import { PressableScale } from '../components/Button';
import { SPACING, RADIUS, TYPOGRAPHY } from '../utils/theme';

export const ProfileScreen = ({ navigation }) => {
  const { colors, state, toggleTheme, logout } = useApp();

  // Target counts
  const targetOrders = state.orders.length;
  const targetWishlist = state.favorites.length;
  const targetReviews = 8; // mock count

  // Animated counters state
  const [ordersCount, setOrdersCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [reviewsCount, setReviewsCount] = useState(0);

  // Stats count-up animation on mount
  useEffect(() => {
    const duration = 800; // ms
    const steps = 30;
    const stepTime = duration / steps;
    
    let currentStep = 0;
    
    const interval = setInterval(() => {
      currentStep++;
      
      setOrdersCount(Math.min(targetOrders, Math.round((targetOrders / steps) * currentStep)));
      setWishlistCount(Math.min(targetWishlist, Math.round((targetWishlist / steps) * currentStep)));
      setReviewsCount(Math.min(targetReviews, Math.round((targetReviews / steps) * currentStep)));
      
      if (currentStep >= steps) {
        clearInterval(interval);
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, [targetOrders, targetWishlist]);

  const handleLogout = () => {
    logout();
    navigation.replace('Auth', { screen: 'Login' });
  };

  const menuItems = [
    { id: 'orders', title: 'My Orders', icon: 'receipt-outline', action: () => navigation.navigate('Orders') },
    { id: 'addresses', title: 'Addresses', icon: 'location-outline', action: () => {} },
    { id: 'payments', title: 'Payment Methods', icon: 'card-outline', action: () => {} },
    { id: 'notifications', title: 'Notifications', icon: 'notifications-outline', action: () => {} },
    { id: 'help', title: 'Help & Support', icon: 'help-circle-outline', action: () => {} },
    { id: 'about', title: 'About ShopEase', icon: 'information-circle-outline', action: () => {} },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* User Info Avatar block */}
        <View style={styles.profileHeader}>
          <LinearGradient
            colors={['#6C63FF', '#FF6584']}
            style={styles.avatarGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={[styles.avatarInner, { backgroundColor: colors.background }]}>
              <Ionicons name="person" size={54} color={colors.primary} />
            </View>
          </LinearGradient>
          <Text style={[styles.userName, { color: colors.text }]}>
            {state.user ? state.user.name : 'ShopEase User'}
          </Text>
          <Text style={[styles.userEmail, { color: colors.textSecondary }]}>
            {state.user ? state.user.email : 'user@shopease.com'}
          </Text>
        </View>

        {/* Stats Row with count-up animations */}
        <View style={[styles.statsContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.statBox}>
            <Text style={[styles.statNumber, { color: colors.primary }]}>{ordersCount}</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Orders</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
          <View style={styles.statBox}>
            <Text style={[styles.statNumber, { color: colors.primary }]}>{wishlistCount}</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Wishlist</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
          <View style={styles.statBox}>
            <Text style={[styles.statNumber, { color: colors.primary }]}>{reviewsCount}</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Reviews</Text>
          </View>
        </View>

        {/* Menu list items */}
        <View style={[styles.menuContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {menuItems.map((item, idx) => (
            <PressableScale
              key={item.id}
              onPress={item.action}
              style={[
                styles.menuItem,
                {
                  borderBottomColor: colors.border,
                  borderBottomWidth: idx === menuItems.length - 1 ? 0 : 1,
                }
              ]}
            >
              <View style={styles.menuLeft}>
                <Ionicons name={item.icon} size={20} color={colors.textSecondary} style={{ marginRight: SPACING.md }} />
                <Text style={[styles.menuTitle, { color: colors.text }]}>{item.title}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
            </PressableScale>
          ))}
        </View>

        {/* Theme Settings card */}
        <View style={[styles.menuContainer, styles.themeContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.menuLeft}>
            <Ionicons name="moon-outline" size={20} color={colors.textSecondary} style={{ marginRight: SPACING.md }} />
            <Text style={[styles.menuTitle, { color: colors.text }]}>Dark Mode</Text>
          </View>
          <Switch
            value={state.theme === 'dark'}
            onValueChange={toggleTheme}
            trackColor={{ false: '#767577', true: colors.primary }}
            thumbColor={state.theme === 'dark' ? '#FFFFFF' : '#f4f3f4'}
          />
        </View>

        {/* Logout Button */}
        <PressableScale
          onPress={handleLogout}
          style={[styles.menuContainer, styles.logoutContainer, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <View style={styles.menuLeft}>
            <Ionicons name="log-out-outline" size={20} color={colors.secondary} style={{ marginRight: SPACING.md }} />
            <Text style={[styles.menuTitle, { color: colors.secondary, fontWeight: '700' }]}>Logout</Text>
          </View>
        </PressableScale>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  profileHeader: {
    alignItems: 'center',
    marginVertical: SPACING.xl,
  },
  avatarGradient: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  avatarInner: {
    width: 94,
    height: 94,
    borderRadius: 47,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userName: {
    fontSize: 22,
    fontWeight: '800',
  },
  userEmail: {
    fontSize: 13,
    marginTop: 2,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    marginBottom: SPACING.lg,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
  },
  menuContainer: {
    borderRadius: RADIUS.md,
    borderWidth: 1,
    marginBottom: SPACING.md,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.lg,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: '500',
  },
  themeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
  },
  logoutContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.lg,
  }
});
