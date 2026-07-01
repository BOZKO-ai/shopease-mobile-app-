import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '../context/AppContext';
import { SPACING, RADIUS, TYPOGRAPHY, GRADIENTS } from '../utils/theme';

export const CreditCard = ({
  cardNumber = '',
  cardHolder = '',
  expiryDate = '',
  cvv = '',
  isFlipped = false,
}) => {
  const { colors } = useApp();
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(animatedValue, {
      toValue: isFlipped ? 180 : 0,
      friction: 8,
      tension: 10,
      useNativeDriver: true,
    }).start();
  }, [isFlipped]);

  const frontInterpolate = animatedValue.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = animatedValue.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const formattedCardNumber = (num) => {
    let clean = num.replace(/\s?/g, '').replace(/[^0-9]/g, '');
    let matches = clean.match(/\d{4,16}/g);
    let match = (matches && matches[0]) || '';
    let parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    return parts.length > 0 ? parts.join('   ') : num || '••••   ••••   ••••   ••••';
  };

  return (
    <View style={styles.cardContainer}>
      {/* Front of the Card */}
      <Animated.View
        style={[
          styles.card,
          styles.cardFront,
          { transform: [{ rotateY: frontInterpolate }] },
        ]}
      >
        <LinearGradient
          colors={GRADIENTS.dark}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[StyleSheet.absoluteFillObject, { borderRadius: RADIUS.md }]}
        />
        <View style={styles.cardHeader}>
          <View style={styles.chip} />
          <Ionicons name="card-outline" size={32} color="#FFFFFF" />
        </View>

        <Text style={styles.cardNumber}>
          {formattedCardNumber(cardNumber)}
        </Text>

        <View style={styles.cardFooter}>
          <View style={styles.footerCol}>
            <Text style={styles.footerLabel}>CARD HOLDER</Text>
            <Text style={styles.footerValue} numberOfLines={1}>
              {cardHolder.toUpperCase() || 'NAME SURNAME'}
            </Text>
          </View>
          <View style={styles.footerCol}>
            <Text style={styles.footerLabel}>EXPIRES</Text>
            <Text style={styles.footerValue}>
              {expiryDate || 'MM/YY'}
            </Text>
          </View>
        </View>
      </Animated.View>

      {/* Back of the Card */}
      <Animated.View
        style={[
          styles.card,
          styles.cardBack,
          { transform: [{ rotateY: backInterpolate }] },
        ]}
      >
        <LinearGradient
          colors={['#16213E', '#1E293B']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[StyleSheet.absoluteFillObject, { borderRadius: RADIUS.md }]}
        />
        <View style={styles.magneticStrip} />

        <View style={styles.signatureContainer}>
          <View style={styles.signatureBar}>
            <Text style={styles.signatureLabel}>AUTHORIZED SIGNATURE</Text>
          </View>
          <View style={styles.cvvBox}>
            <Text style={styles.cvvText}>{cvv || '•••'}</Text>
          </View>
        </View>

        <View style={styles.backFooter}>
          <Text style={styles.backInfoText}>
            This card is mock property of ShopEase App. For demonstration purposes only.
          </Text>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: '100%',
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: SPACING.md,
  },
  card: {
    width: '90%',
    height: 190,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    position: 'absolute',
    backfaceVisibility: 'hidden',
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 10,
    overflow: 'hidden',
  },
  cardFront: {
    justifyContent: 'space-between',
    zIndex: 2,
  },
  cardBack: {
    justifyContent: 'space-between',
    paddingHorizontal: 0,
    paddingVertical: SPACING.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chip: {
    width: 45,
    height: 35,
    borderRadius: 6,
    backgroundColor: '#FBBF24',
  },
  cardNumber: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 2,
    marginVertical: SPACING.md,
    textAlign: 'center',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footerCol: {
    flexDirection: 'column',
  },
  footerLabel: {
    color: '#9CA3AF',
    fontSize: 8,
    fontWeight: '500',
    marginBottom: 2,
  },
  footerValue: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  magneticStrip: {
    height: 40,
    backgroundColor: '#111827',
    width: '100%',
    marginTop: 10,
  },
  signatureContainer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    alignItems: 'center',
    marginTop: 15,
  },
  signatureBar: {
    flex: 1,
    height: 35,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    paddingLeft: SPACING.sm,
  },
  signatureLabel: {
    fontSize: 7,
    color: '#9CA3AF',
  },
  cvvBox: {
    width: 55,
    height: 30,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cvvText: {
    fontSize: 14,
    fontWeight: '700',
    fontStyle: 'italic',
    color: '#111827',
  },
  backFooter: {
    paddingHorizontal: SPACING.lg,
    alignItems: 'center',
  },
  backInfoText: {
    color: '#9CA3AF',
    fontSize: 8,
    textAlign: 'center',
  },
});
