import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, KeyboardAvoidingView, Platform, Animated,  } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { Input } from '../components/Input';
import { CreditCard } from '../components/CreditCard';
import { PrimaryButton, PressableScale } from '../components/Button';
import { SPACING, RADIUS, TYPOGRAPHY } from '../utils/theme';

export const CheckoutScreen = ({ route, navigation }) => {
  const { colors, placeOrder, state } = useApp();
  const { summary } = route.params;

  const [currentStep, setCurrentStep] = useState(0); // 0: Address, 1: Payment, 2: Review

  // Step 1: Address State
  const [fullName, setFullName] = useState(state.user ? state.user.name : '');
  const [phone, setPhone] = useState('+1 (555) 123-4567');
  const [addressLine1, setAddressLine1] = useState('123 Shopping Blvd');
  const [addressLine2, setAddressLine2] = useState('Suite 404');
  const [city, setCity] = useState('Metro City');
  const [zipCode, setZipCode] = useState('90210');
  const [addressErrors, setAddressErrors] = useState({});

  // Step 2: Payment State
  const [paymentMethod, setPaymentMethod] = useState('card'); // card, cod, wallet
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState(state.user ? state.user.name : '');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [isFlipped, setIsFlipped] = useState(false);
  const [paymentErrors, setPaymentErrors] = useState({});

  // Progress Bar Animation
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(progressAnim, {
      toValue: currentStep === 0 ? 0.16 : currentStep === 1 ? 0.5 : 1,
      useNativeDriver: false,
      friction: 8,
    }).start();
  }, [currentStep]);

  // Form Validations
  const validateAddress = () => {
    let valid = true;
    let errors = {};
    if (!fullName) { errors.fullName = 'Name is required'; valid = false; }
    if (!phone) { errors.phone = 'Phone number is required'; valid = false; }
    if (!addressLine1) { errors.addressLine1 = 'Address is required'; valid = false; }
    if (!city) { errors.city = 'City is required'; valid = false; }
    if (!zipCode) { errors.zipCode = 'ZIP Code is required'; valid = false; }
    
    setAddressErrors(errors);
    return valid;
  };

  const validateCard = () => {
    if (paymentMethod !== 'card') return true;

    let valid = true;
    let errors = {};
    if (!cardNumber || cardNumber.length < 16) { errors.cardNumber = 'Enter valid 16-digit card'; valid = false; }
    if (!cardHolder) { errors.cardHolder = 'Cardholder name is required'; valid = false; }
    if (!expiryDate || !/^\d{2}\/\d{2}$/.test(expiryDate)) { errors.expiryDate = 'Expiry must be MM/YY'; valid = false; }
    if (!cvv || cvv.length < 3) { errors.cvv = 'CVV must be 3 digits'; valid = false; }

    setPaymentErrors(errors);
    return valid;
  };

  const handleNext = () => {
    if (currentStep === 0) {
      if (validateAddress()) setCurrentStep(1);
    } else if (currentStep === 1) {
      if (validateCard()) setCurrentStep(2);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      navigation.goBack();
    }
  };

  const handlePlaceOrder = () => {
    const fullAddress = `${addressLine1}, ${addressLine2 ? addressLine2 + ', ' : ''}${city} ${zipCode}`;
    const payment = paymentMethod === 'card' ? 'Credit Card (ending in ' + cardNumber.slice(-4) + ')' : paymentMethod === 'cod' ? 'Cash on Delivery' : 'Wallet Payment';
    
    placeOrder(fullAddress, payment, summary);
    navigation.replace('OrderSuccess', { summary });
  };

  // Pre-fill / saved address select
  const selectSavedAddress = () => {
    setFullName('Jane Smith');
    setPhone('+1 (202) 555-0143');
    setAddressLine1('1600 Amphitheatre Pkwy');
    setAddressLine2('');
    setCity('Mountain View');
    setZipCode('94043');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Checkout" showBack onBack={handleBack} />

      {/* Steps Progress Indicator */}
      <View style={styles.stepProgressWrapper}>
        <View style={styles.stepsRow}>
          {['Address', 'Payment', 'Review'].map((label, idx) => {
            const isActive = idx <= currentStep;
            return (
              <View key={idx} style={styles.stepItem}>
                <View
                  style={[
                    styles.stepCircle,
                    {
                      backgroundColor: isActive ? colors.primary : colors.border,
                      borderColor: isActive ? colors.primary : colors.border,
                    }
                  ]}
                >
                  <Text style={styles.stepNumber}>{idx + 1}</Text>
                </View>
                <Text style={[styles.stepLabel, { color: isActive ? colors.text : colors.textSecondary }]}>
                  {label}
                </Text>
              </View>
            );
          })}
        </View>
        {/* Underline progress bar fill */}
        <View style={[styles.progressBarBg, { backgroundColor: colors.border }]}>
          <Animated.View
            style={[
              styles.progressBarFill,
              {
                backgroundColor: colors.primary,
                width: progressAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0%', '100%'],
                })
              }
            ]}
          />
        </View>
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          
          {/* STEP 1: Address */}
          {currentStep === 0 && (
            <View style={styles.stepContainer}>
              <View style={styles.savedAddressHeader}>
                <Text style={[styles.stepTitle, { color: colors.text }]}>Shipping Address</Text>
                <PressableScale onPress={selectSavedAddress}>
                  <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 13 }}>Use Saved Address</Text>
                </PressableScale>
              </View>

              <Input
                label="Full Name"
                value={fullName}
                onChangeText={(text) => {
                  setFullName(text);
                  if (addressErrors.fullName) setAddressErrors({ ...addressErrors, fullName: null });
                }}
                error={addressErrors.fullName}
                icon="person-outline"
              />

              <Input
                label="Phone Number"
                value={phone}
                onChangeText={(text) => {
                  setPhone(text);
                  if (addressErrors.phone) setAddressErrors({ ...addressErrors, phone: null });
                }}
                error={addressErrors.phone}
                icon="call-outline"
                keyboardType="phone-pad"
              />

              <Input
                label="Address Line 1"
                value={addressLine1}
                onChangeText={(text) => {
                  setAddressLine1(text);
                  if (addressErrors.addressLine1) setAddressErrors({ ...addressErrors, addressLine1: null });
                }}
                error={addressErrors.addressLine1}
                icon="location-outline"
              />

              <Input
                label="Address Line 2 (Optional)"
                value={addressLine2}
                onChangeText={setAddressLine2}
                icon="business-outline"
              />

              <View style={styles.rowInputs}>
                <View style={{ flex: 1, marginRight: SPACING.sm }}>
                  <Input
                    label="City"
                    value={city}
                    onChangeText={(text) => {
                      setCity(text);
                      if (addressErrors.city) setAddressErrors({ ...addressErrors, city: null });
                    }}
                    error={addressErrors.city}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Input
                    label="ZIP Code"
                    value={zipCode}
                    onChangeText={(text) => {
                      setZipCode(text);
                      if (addressErrors.zipCode) setAddressErrors({ ...addressErrors, zipCode: null });
                    }}
                    error={addressErrors.zipCode}
                    keyboardType="numeric"
                  />
                </View>
              </View>

              <PrimaryButton title="Continue to Payment" onPress={handleNext} style={styles.stepBtn} />
            </View>
          )}

          {/* STEP 2: Payment */}
          {currentStep === 1 && (
            <View style={styles.stepContainer}>
              <Text style={[styles.stepTitle, { color: colors.text }]}>Payment Method</Text>

              {/* Payment selection tags */}
              <View style={styles.paymentMethodsRow}>
                {['card', 'cod', 'wallet'].map((method) => {
                  const isActive = paymentMethod === method;
                  let icon = 'card-outline';
                  let label = 'Credit Card';
                  if (method === 'cod') { icon = 'cash-outline'; label = 'COD'; }
                  if (method === 'wallet') { icon = 'wallet-outline'; label = 'Wallet'; }

                  return (
                    <PressableScale
                      key={method}
                      onPress={() => setPaymentMethod(method)}
                      style={[
                        styles.paymentChip,
                        {
                          backgroundColor: isActive ? colors.primary : colors.card,
                          borderColor: isActive ? colors.primary : colors.border,
                          flex: 1,
                          marginHorizontal: 3,
                        }
                      ]}
                    >
                      <Ionicons name={icon} size={20} color={isActive ? '#FFFFFF' : colors.text} />
                      <Text style={[styles.paymentChipText, { color: isActive ? '#FFFFFF' : colors.text }]}>
                        {label}
                      </Text>
                    </PressableScale>
                  );
                })}
              </View>

              {paymentMethod === 'card' ? (
                <View style={{ width: '100%' }}>
                  {/* flipping card */}
                  <CreditCard
                    cardNumber={cardNumber}
                    cardHolder={cardHolder}
                    expiryDate={expiryDate}
                    cvv={cvv}
                    isFlipped={isFlipped}
                  />

                  <Input
                    label="Card Number"
                    value={cardNumber}
                    onChangeText={(text) => {
                      setCardNumber(text);
                      if (paymentErrors.cardNumber) setPaymentErrors({ ...paymentErrors, cardNumber: null });
                    }}
                    error={paymentErrors.cardNumber}
                    icon="card-outline"
                    keyboardType="numeric"
                    maxLength={16}
                    onFocus={() => setIsFlipped(false)}
                  />

                  <Input
                    label="Card Holder"
                    value={cardHolder}
                    onChangeText={(text) => {
                      setCardHolder(text);
                      if (paymentErrors.cardHolder) setPaymentErrors({ ...paymentErrors, cardHolder: null });
                    }}
                    error={paymentErrors.cardHolder}
                    icon="person-outline"
                    onFocus={() => setIsFlipped(false)}
                  />

                  <View style={styles.rowInputs}>
                    <View style={{ flex: 1, marginRight: SPACING.sm }}>
                      <Input
                        label="Expiry (MM/YY)"
                        value={expiryDate}
                        onChangeText={(text) => {
                          setExpiryDate(text);
                          if (paymentErrors.expiryDate) setPaymentErrors({ ...paymentErrors, expiryDate: null });
                        }}
                        error={paymentErrors.expiryDate}
                        maxLength={5}
                        onFocus={() => setIsFlipped(false)}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Input
                        label="CVV"
                        value={cvv}
                        onChangeText={(text) => {
                          setCvv(text);
                          if (paymentErrors.cvv) setPaymentErrors({ ...paymentErrors, cvv: null });
                        }}
                        error={paymentErrors.cvv}
                        keyboardType="numeric"
                        maxLength={3}
                        onFocus={() => setIsFlipped(true)}
                        onBlur={() => setIsFlipped(false)}
                      />
                    </View>
                  </View>
                </View>
              ) : (
                <View style={[styles.paymentMethodNotice, { backgroundColor: colors.card, borderColor: colors.border }]}>
                  <Ionicons
                    name={paymentMethod === 'cod' ? 'checkmark-circle-outline' : 'wallet-outline'}
                    size={48}
                    color={colors.primary}
                    style={{ marginBottom: SPACING.sm }}
                  />
                  <Text style={[styles.noticeText, { color: colors.text }]}>
                    {paymentMethod === 'cod'
                      ? 'You have selected Cash on Delivery. You can pay our delivery agent in cash upon receiving the order.'
                      : 'You have selected Wallet. The amount will be automatically deducted from your linked digital wallet.'}
                  </Text>
                </View>
              )}

              <View style={styles.actionButtonsRow}>
                <PressableScale onPress={handleBack} style={[styles.backOutlineBtn, { borderColor: colors.border }]}>
                  <Text style={{ color: colors.text, fontWeight: '700' }}>Back</Text>
                </PressableScale>
                <View style={{ flex: 1, marginLeft: SPACING.md }}>
                  <PrimaryButton title="Review Order" onPress={handleNext} />
                </View>
              </View>
            </View>
          )}

          {/* STEP 3: Review */}
          {currentStep === 2 && (
            <View style={styles.stepContainer}>
              <Text style={[styles.stepTitle, { color: colors.text }]}>Order Review</Text>

              {/* Shipping Review card */}
              <View style={[styles.reviewCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={styles.reviewCardHeader}>
                  <Ionicons name="location-outline" size={20} color={colors.primary} />
                  <Text style={[styles.reviewCardTitle, { color: colors.text }]}>Shipping Address</Text>
                </View>
                <Text style={[styles.reviewCardValue, { color: colors.textSecondary }]}>
                  {fullName}
                </Text>
                <Text style={[styles.reviewCardValue, { color: colors.textSecondary }]}>
                  {addressLine1}, {addressLine2 ? addressLine2 + ', ' : ''}{city} {zipCode}
                </Text>
                <Text style={[styles.reviewCardValue, { color: colors.textSecondary }]}>
                  {phone}
                </Text>
              </View>

              {/* Payment Review card */}
              <View style={[styles.reviewCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={styles.reviewCardHeader}>
                  <Ionicons name="card-outline" size={20} color={colors.primary} />
                  <Text style={[styles.reviewCardTitle, { color: colors.text }]}>Payment Method</Text>
                </View>
                <Text style={[styles.reviewCardValue, { color: colors.textSecondary }]}>
                  {paymentMethod === 'card'
                    ? `Credit Card (ending in ${cardNumber.slice(-4)})`
                    : paymentMethod === 'cod'
                    ? 'Cash on Delivery (COD)'
                    : 'ShopEase Wallet'}
                </Text>
              </View>

              {/* Pricing Summary card */}
              <View style={[styles.reviewCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={styles.reviewCardHeader}>
                  <Ionicons name="receipt-outline" size={20} color={colors.primary} />
                  <Text style={[styles.reviewCardTitle, { color: colors.text }]}>Price Details</Text>
                </View>
                <View style={styles.reviewSummaryRow}>
                  <Text style={{ color: colors.textSecondary }}>Subtotal</Text>
                  <Text style={{ color: colors.text }}>${summary.subtotal.toFixed(2)}</Text>
                </View>
                {summary.discount > 0 && (
                  <View style={styles.reviewSummaryRow}>
                    <Text style={{ color: colors.textSecondary }}>Discount</Text>
                    <Text style={{ color: colors.secondary }}>-${summary.discount.toFixed(2)}</Text>
                  </View>
                )}
                <View style={styles.reviewSummaryRow}>
                  <Text style={{ color: colors.textSecondary }}>Delivery</Text>
                  <Text style={{ color: colors.text }}>{summary.delivery === 0 ? 'Free' : `$${summary.delivery.toFixed(2)}`}</Text>
                </View>
                <View style={[styles.reviewDivider, { backgroundColor: colors.border }]} />
                <View style={[styles.reviewSummaryRow, { marginBottom: 0 }]}>
                  <Text style={{ color: colors.text, fontWeight: '800', fontSize: 16 }}>Total</Text>
                  <Text style={{ color: colors.primary, fontWeight: '900', fontSize: 18 }}>${summary.total.toFixed(2)}</Text>
                </View>
              </View>

              <View style={styles.actionButtonsRow}>
                <PressableScale onPress={handleBack} style={[styles.backOutlineBtn, { borderColor: colors.border }]}>
                  <Text style={{ color: colors.text, fontWeight: '700' }}>Back</Text>
                </PressableScale>
                <View style={{ flex: 1, marginLeft: SPACING.md }}>
                  <PrimaryButton title="Place Order" onPress={handlePlaceOrder} />
                </View>
              </View>
            </View>
          )}

          <View style={{ height: 100 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  stepProgressWrapper: {
    paddingHorizontal: SPACING.xxxl,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    position: 'relative',
  },
  stepsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    zIndex: 2,
  },
  stepItem: {
    alignItems: 'center',
  },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  stepNumber: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  stepLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 4,
  },
  progressBarBg: {
    position: 'absolute',
    top: 26,
    left: '12%',
    width: '76%',
    height: 3,
    zIndex: 1,
  },
  progressBarFill: {
    height: '100%',
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  stepContainer: {
    width: '100%',
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: SPACING.lg,
  },
  savedAddressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowInputs: {
    flexDirection: 'row',
  },
  stepBtn: {
    marginTop: SPACING.md,
  },
  paymentMethodsRow: {
    flexDirection: 'row',
    marginBottom: SPACING.lg,
  },
  paymentChip: {
    flexDirection: 'row',
    height: 46,
    borderRadius: RADIUS.sm,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  paymentChipText: {
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 6,
  },
  paymentMethodNotice: {
    alignItems: 'center',
    padding: SPACING.xl,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    marginVertical: SPACING.xxl,
  },
  noticeText: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    marginTop: SPACING.xl,
    alignItems: 'center',
  },
  backOutlineBtn: {
    height: 56,
    paddingHorizontal: SPACING.xxl,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reviewCard: {
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    marginBottom: SPACING.md,
  },
  reviewCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  reviewCardTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 6,
  },
  reviewCardValue: {
    fontSize: 13,
    lineHeight: 18,
    marginTop: 2,
  },
  reviewSummaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  reviewDivider: {
    height: 1,
    marginVertical: SPACING.sm,
  }
});
