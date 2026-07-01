import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, Text, Dimensions, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { PressableScale } from './Button';
import { SPACING, RADIUS, TYPOGRAPHY } from '../utils/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const TAB_BAR_MARGIN = SPACING.md;
const TAB_BAR_WIDTH = SCREEN_WIDTH - TAB_BAR_MARGIN * 2;

export const CustomTabBar = ({ state, descriptors, navigation }) => {
  const { colors, state: appState } = useApp();
  const numTabs = state.routes.length;
  const tabWidth = TAB_BAR_WIDTH / numTabs;

  const slideAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: state.index * tabWidth,
      useNativeDriver: true,
      friction: 8,
      tension: 40,
    }).start();
  }, [state.index]);

  return (
    <View style={styles.outerContainer}>
      <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Animated.View
          style={[
            styles.indicator,
            {
              width: tabWidth - SPACING.sm * 2,
              left: SPACING.sm,
              backgroundColor: colors.primary + '1A',
              transform: [{ translateX: slideAnim }],
            }
          ]}
        />

        {state.routes.map((route, index) => {
          const { descriptors: _, ...routeState } = state;
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;

          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate({ name: route.name, merge: true });
            }
          };

          let iconName = 'home-outline';
          let focusedIconName = 'home';
          let badgeCount = 0;

          if (route.name === 'HomeStack') {
            iconName = 'home-outline';
            focusedIconName = 'home';
          } else if (route.name === 'SearchStack') {
            iconName = 'search-outline';
            focusedIconName = 'search';
          } else if (route.name === 'WishlistStack') {
            iconName = 'heart-outline';
            focusedIconName = 'heart';
            badgeCount = appState.favorites ? appState.favorites.length : 0;
          } else if (route.name === 'ProfileStack') {
            iconName = 'person-outline';
            focusedIconName = 'person';
          }

          return (
            <PressableScale
              key={route.key}
              onPress={onPress}
              activeScale={0.9}
              style={styles.tabBtn}
            >
              <TabIcon
                iconName={isFocused ? focusedIconName : iconName}
                label={label}
                isFocused={isFocused}
                colors={colors}
                badgeCount={badgeCount}
              />
            </PressableScale>
          );
        })}
      </View>
    </View>
  );
};

const TabIcon = ({ iconName, label, isFocused, colors, badgeCount }) => {
  const scale = useRef(new Animated.Value(isFocused ? 1.15 : 1)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: isFocused ? 1.15 : 1,
      useNativeDriver: true,
      friction: 6,
    }).start();
  }, [isFocused]);

  const displayLabel = label === 'HomeStack' ? 'Home' : label === 'SearchStack' ? 'Search' : label === 'WishlistStack' ? 'Wishlist' : label === 'ProfileStack' ? 'Profile' : label;

  return (
    <Animated.View style={[styles.tabContent, { transform: [{ scale }] }]}>
      <View style={styles.iconContainer}>
        <Ionicons
          name={iconName}
          size={22}
          color={isFocused ? colors.primary : colors.textSecondary}
        />
        {badgeCount > 0 && (
          <View style={[styles.badge, { backgroundColor: colors.secondary }]}>
            <Text style={styles.badgeText}>{badgeCount}</Text>
          </View>
        )}
      </View>
      <Text
        style={[
          styles.tabLabel,
          {
            color: isFocused ? colors.primary : colors.textSecondary,
            fontWeight: isFocused ? '700' : '500',
            marginTop: 2,
          }
        ]}
      >
        {displayLabel}
      </Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    position: 'absolute',
    bottom: SPACING.md,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },
  container: {
    flexDirection: 'row',
    width: TAB_BAR_WIDTH,
    height: 65,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 8,
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: SPACING.sm,
    position: 'relative',
    overflow: 'hidden',
  },
  indicator: {
    position: 'absolute',
    height: 45,
    borderRadius: RADIUS.pill,
  },
  tabBtn: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -8,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 2,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '800',
    textAlign: 'center',
  },
  tabLabel: {
    fontSize: 10,
  }
});
