import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, View, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { PrimaryButton } from '../components/Button';
import { SPACING, RADIUS, TYPOGRAPHY } from '../utils/theme';

export const OrderSuccessScreen = ({ route, navigation }) => {
  const { colors } = useApp();
  const { summary } = route.params;

  // Animation values
  const circleScale = useRef(new Animated.Value(0)).current;
  const checkScale = useRef(new Animated.Value(0)).current;
  const cardOpacity = useRef(new Animated.Value(0)).current;
  const cardTranslateY = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    // Run animations in sequence
    Animated.sequence([
      Animated.spring(circleScale, {
        toValue: 1,
        friction: 5,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.spring(checkScale, {
        toValue: 1,
        friction: 5,
        tension: 50,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.timing(cardOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.spring(cardTranslateY, {
          toValue: 0,
          friction: 6,
          useNativeDriver: true,
        })
      ])
    ]).start();
  }, []);

  const orderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;

  const handleHomePress = () => {
    // Return to main tabs
    navigation.replace('Main');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        
        {/* Animated Checkmark Circle */}
        <Animated.View
          style={[
            styles.successCircle,
            {
              backgroundColor: colors.success,
              transform: [{ scale: circleScale }],
            }
          ]}
        >
          <Animated.View style={{ transform: [{ scale: checkScale }] }}>
            <Ionicons name="checkmark" size={50} color="#FFFFFF" />
          </Animated.View>
        </Animated.View>

        {/* Animated Order Summary Card */}
        <Animated.View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              opacity: cardOpacity,
              transform: [{ translateY: cardTranslateY }],
            }
          ]}
        >
          <Text style={[styles.title, { color: colors.text }]}>Order Placed Successfully!</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Thank you for shopping with ShopEase. Your order has been confirmed and is being processed.
          </Text>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <View style={styles.receiptRow}>
            <Text style={{ color: colors.textSecondary }}>Order ID</Text>
            <Text style={{ color: colors.text, fontWeight: '700' }}>{orderId}</Text>
          </View>

          <View style={styles.receiptRow}>
            <Text style={{ color: colors.textSecondary }}>Amount Paid</Text>
            <Text style={{ color: colors.primary, fontWeight: '800' }}>${summary.total.toFixed(2)}</Text>
          </View>

          <View style={styles.receiptRow}>
            <Text style={{ color: colors.textSecondary }}>Estimated Delivery</Text>
            <Text style={{ color: colors.text, fontWeight: '700' }}>24 Hours (Express)</Text>
          </View>

          <PrimaryButton
            title="Continue Shopping"
            onPress={handleHomePress}
            style={styles.homeBtn}
          />
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xxl,
  },
  successCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.xxxl,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  card: {
    width: '100%',
    padding: SPACING.xl,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: SPACING.md,
  },
  divider: {
    height: 1,
    width: '100%',
    marginVertical: SPACING.md,
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: SPACING.md,
  },
  homeBtn: {
    marginTop: SPACING.lg,
    width: '100%',
  }
});
