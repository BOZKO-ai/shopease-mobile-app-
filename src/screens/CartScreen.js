import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, ScrollView, Image, Animated, TextInput,  } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { COUPONS } from '../data/mockData';
import { Header } from '../components/Header';
import { PressableScale, PrimaryButton } from '../components/Button';
import { SPACING, RADIUS, TYPOGRAPHY } from '../utils/theme';

export const CartScreen = ({ navigation }) => {
  const { colors, state, updateQuantity, removeFromCart, applyCoupon, removeCoupon } = useApp();
  const [couponText, setCouponText] = useState('');
  const [couponError, setCouponError] = useState('');

  const cartItems = state.cart;

  // Totals calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  
  let discount = 0;
  if (state.appliedCoupon) {
    const { discountType, value, minSpend } = state.appliedCoupon;
    if (subtotal >= minSpend) {
      if (discountType === 'percentage') {
        discount = subtotal * (value / 100);
      } else {
        discount = value;
      }
    }
  }

  const delivery = subtotal > 100 || subtotal === 0 ? 0 : 9.99;
  const total = subtotal - discount + delivery;

  const handleApplyCoupon = () => {
    setCouponError('');
    const coupon = COUPONS.find((c) => c.code.toUpperCase() === couponText.trim().toUpperCase());
    
    if (!coupon) {
      setCouponError('Invalid promo code');
      return;
    }

    if (subtotal < coupon.minSpend) {
      setCouponError(`Min spend of $${coupon.minSpend} required`);
      return;
    }

    applyCoupon(coupon);
  };

  const handleCheckout = () => {
    navigation.navigate('Checkout', {
      summary: {
        subtotal,
        discount,
        delivery,
        total,
      }
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="My Cart" showBack />

      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyEmoji}>🛒</Text>
          <Text style={[styles.emptyText, { color: colors.text }]}>Your cart is empty</Text>
          <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
            Looks like you haven't added anything to your cart yet. Let's find some items!
          </Text>
          <PrimaryButton
            title="Shop Now"
            onPress={() => navigation.navigate('HomeStack')}
            style={styles.shopNowBtn}
          />
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {/* Cart items list */}
          <View style={styles.itemsList}>
            {cartItems.map((item, index) => (
              <CartItemRow
                key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                item={item}
                colors={colors}
                onUpdateQty={(val) => updateQuantity(item.product.id, item.selectedColor, item.selectedSize, item.quantity + val)}
                onDelete={() => removeFromCart(item.product.id, item.selectedColor, item.selectedSize)}
              />
            ))}
          </View>

          {/* Promo code area */}
          <View style={[styles.couponCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.couponTitle, { color: colors.text }]}>Promo Code</Text>
            <View style={styles.couponRow}>
              <TextInput
                placeholder="Enter code (e.g. EASE20)"
                placeholderTextColor={colors.textSecondary}
                value={couponText}
                onChangeText={(text) => {
                  setCouponText(text);
                  if (couponError) setCouponError('');
                }}
                style={[
                  styles.couponInput,
                  {
                    color: colors.text,
                    borderColor: couponError ? colors.secondary : colors.border,
                    backgroundColor: colors.background,
                  }
                ]}
              />
              <PressableScale
                onPress={state.appliedCoupon ? removeCoupon : handleApplyCoupon}
                style={[
                  styles.couponBtn,
                  {
                    backgroundColor: state.appliedCoupon ? colors.secondary : colors.primary,
                  }
                ]}
              >
                <Text style={styles.couponBtnText}>
                  {state.appliedCoupon ? 'Remove' : 'Apply'}
                </Text>
              </PressableScale>
            </View>
            {couponError ? (
              <Text style={[styles.errorText, { color: colors.secondary }]}>{couponError}</Text>
            ) : null}
            {state.appliedCoupon ? (
              <Text style={[styles.successText, { color: colors.success }]}>
                Coupon applied: {state.appliedCoupon.value}
                {state.appliedCoupon.discountType === 'percentage' ? '%' : '$'} OFF!
              </Text>
            ) : null}
          </View>

          {/* Order Summary */}
          <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.summaryTitle, { color: colors.text }]}>Order Summary</Text>
            
            <View style={styles.summaryRow}>
              <Text style={{ color: colors.textSecondary }}>Subtotal</Text>
              <Text style={{ color: colors.text, fontWeight: '600' }}>${subtotal.toFixed(2)}</Text>
            </View>

            {discount > 0 && (
              <View style={styles.summaryRow}>
                <Text style={{ color: colors.textSecondary }}>Discount</Text>
                <Text style={{ color: colors.secondary, fontWeight: '600' }}>-${discount.toFixed(2)}</Text>
              </View>
            )}

            <View style={styles.summaryRow}>
              <Text style={{ color: colors.textSecondary }}>Delivery</Text>
              <Text style={{ color: colors.text, fontWeight: '600' }}>
                {delivery === 0 ? 'Free' : `$${delivery.toFixed(2)}`}
              </Text>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <View style={[styles.summaryRow, { marginBottom: 0 }]}>
              <Text style={[styles.totalLabel, { color: colors.text }]}>Total</Text>
              <Text style={[styles.totalValue, { color: colors.primary }]}>${total.toFixed(2)}</Text>
            </View>
          </View>

          {/* Proceed to checkout CTA */}
          <PrimaryButton
            title="Proceed to Checkout"
            onPress={handleCheckout}
            style={styles.checkoutBtn}
          />
          
          <View style={{ height: 100 }} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

// Sub-component for individual animated row
const CartItemRow = ({ item, colors, onUpdateQty, onDelete }) => {
  const animatedOpacity = useRef(new Animated.Value(1)).current;
  const animatedHeight = useRef(new Animated.Value(100)).current;

  const handleDeletePress = () => {
    // Run slide out + height collapse sequence
    Animated.parallel([
      Animated.timing(animatedOpacity, {
        toValue: 0,
        duration: 250,
        useNativeDriver: false,
      }),
      Animated.timing(animatedHeight, {
        toValue: 0,
        duration: 250,
        useNativeDriver: false,
      })
    ]).start(() => {
      // Trigger context delete
      onDelete();
    });
  };

  return (
    <Animated.View
      style={[
        styles.itemRow,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: animatedOpacity,
          height: animatedHeight,
        }
      ]}
    >
      <Image source={{ uri: item.product.images[0] }} style={styles.itemImage} />
      
      <View style={styles.itemInfo}>
        <Text style={[styles.itemName, { color: colors.text }]} numberOfLines={1}>
          {item.product.name}
        </Text>
        
        <Text style={[styles.itemVariant, { color: colors.textSecondary }]}>
          Color: {item.selectedColor} • Size: {item.selectedSize}
        </Text>

        <Text style={[styles.itemPrice, { color: colors.primary }]}>
          ${item.product.price.toFixed(2)}
        </Text>
      </View>

      {/* Quantity & Delete Controls */}
      <View style={styles.controlsCol}>
        <PressableScale onPress={handleDeletePress} style={styles.trashBtn}>
          <Ionicons name="trash-outline" size={18} color={colors.secondary} />
        </PressableScale>

        <View style={[styles.qtyRow, { borderColor: colors.border, backgroundColor: colors.background }]}>
          <PressableScale onPress={() => onUpdateQty(-1)} style={styles.qtyBtn}>
            <Ionicons name="remove" size={14} color={colors.text} />
          </PressableScale>
          <Text style={[styles.qtyText, { color: colors.text }]}>{item.quantity}</Text>
          <PressableScale onPress={() => onUpdateQty(1)} style={styles.qtyBtn}>
            <Ionicons name="add" size={14} color={colors.text} />
          </PressableScale>
        </View>
      </View>
    </Animated.View>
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xxxl,
  },
  emptyEmoji: {
    fontSize: 70,
    marginBottom: SPACING.lg,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 8,
  },
  emptySub: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  shopNowBtn: {
    marginTop: SPACING.xxl,
    width: 200,
  },
  itemsList: {
    marginBottom: SPACING.md,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    marginBottom: SPACING.sm,
    overflow: 'hidden',
  },
  itemImage: {
    width: 70,
    height: 70,
    borderRadius: RADIUS.sm,
    backgroundColor: '#F3F4F6',
  },
  itemInfo: {
    flex: 1,
    marginLeft: SPACING.md,
    justifyContent: 'center',
  },
  itemName: {
    fontSize: 14,
    fontWeight: '700',
  },
  itemVariant: {
    fontSize: 11,
    marginTop: 2,
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '800',
    marginTop: 4,
  },
  controlsCol: {
    height: '100%',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  trashBtn: {
    padding: 2,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 6,
    overflow: 'hidden',
  },
  qtyBtn: {
    width: 26,
    height: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    width: 22,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '700',
  },
  couponCard: {
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    marginBottom: SPACING.md,
  },
  couponTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  couponRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  couponInput: {
    flex: 1,
    height: 44,
    borderWidth: 1.5,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    fontSize: 13,
    marginRight: SPACING.sm,
  },
  couponBtn: {
    height: 44,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  couponBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  errorText: {
    fontSize: 12,
    marginTop: 4,
  },
  successText: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  summaryCard: {
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    marginBottom: SPACING.lg,
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: SPACING.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  divider: {
    height: 1,
    marginVertical: SPACING.md,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '800',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '900',
  },
  checkoutBtn: {
    width: '100%',
  }
});
