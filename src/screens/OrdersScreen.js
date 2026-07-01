import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, Image, LayoutAnimation, Platform, UIManager,  } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { PressableScale, PrimaryButton } from '../components/Button';
import { SPACING, RADIUS, TYPOGRAPHY } from '../utils/theme';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export const OrdersScreen = ({ navigation }) => {
  const { colors, state } = useApp();
  const [activeTab, setActiveTab] = useState('all'); // all, active, delivered, cancelled
  const [expandedOrders, setExpandedOrders] = useState([]); // List of expanded order IDs

  const orders = state.orders;

  // Filter orders based on selected tab
  const filteredOrders = orders.filter((order) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'active') return order.status === 'pending' || order.status === 'shipped';
    if (activeTab === 'delivered') return order.status === 'delivered';
    if (activeTab === 'cancelled') return order.status === 'cancelled';
    return true;
  });

  const toggleExpand = (orderId) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    if (expandedOrders.includes(orderId)) {
      setExpandedOrders(expandedOrders.filter((id) => id !== orderId));
    } else {
      setExpandedOrders([...expandedOrders, orderId]);
    }
  };

  const getStatusDetails = (status) => {
    switch (status) {
      case 'pending':
        return { label: 'Pending', color: '#FBBF24', icon: 'time-outline' };
      case 'shipped':
        return { label: 'Shipped', color: '#3B82F6', icon: 'airplane-outline' };
      case 'delivered':
        return { label: 'Delivered', color: '#10B981', icon: 'checkmark-circle-outline' };
      case 'cancelled':
        return { label: 'Cancelled', color: '#EF4444', icon: 'close-circle-outline' };
      default:
        return { label: 'Pending', color: '#FBBF24', icon: 'time-outline' };
    }
  };

  const renderOrderItem = ({ item }) => {
    const isExpanded = expandedOrders.includes(item.id);
    const status = getStatusDetails(item.status);

    return (
      <View style={[styles.orderCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        {/* Order Header Row */}
        <View style={[styles.cardHeader, { borderBottomColor: colors.border }]}>
          <View>
            <Text style={[styles.orderIdText, { color: colors.text }]}>{item.id}</Text>
            <Text style={[styles.orderDate, { color: colors.textSecondary }]}>Placed on {item.date}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: status.color + '1A' }]}>
            <Ionicons name={status.icon} size={12} color={status.color} style={{ marginRight: 4 }} />
            <Text style={[styles.statusLabel, { color: status.color }]}>{status.label}</Text>
          </View>
        </View>

        {/* Short Summary */}
        <View style={styles.cardSummary}>
          <View>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Total Price</Text>
            <Text style={[styles.summaryValue, { color: colors.primary }]}>${item.summary.total.toFixed(2)}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Items count</Text>
            <Text style={[styles.summaryValue, { color: colors.text }]}>
              {item.items.reduce((acc, i) => acc + i.quantity, 0)} items
            </Text>
          </View>
        </View>

        {/* Expandable items details */}
        {isExpanded && (
          <View style={[styles.expandedItemsList, { borderTopColor: colors.border }]}>
            {item.items.map((cartItem, idx) => (
              <View key={idx} style={[styles.itemRow, { borderBottomColor: colors.border, borderBottomWidth: idx === item.items.length - 1 ? 0 : 1 }]}>
                <Image source={{ uri: cartItem.product.images[0] }} style={styles.itemImage} />
                <View style={styles.itemInfo}>
                  <Text style={[styles.itemName, { color: colors.text }]} numberOfLines={1}>
                    {cartItem.product.name}
                  </Text>
                  <Text style={[styles.itemVariant, { color: colors.textSecondary }]}>
                    Qty: {cartItem.quantity} • Color: {cartItem.selectedColor} • Size: {cartItem.selectedSize}
                  </Text>
                  <Text style={[styles.itemPrice, { color: colors.primary }]}>
                    ${(cartItem.product.price * cartItem.quantity).toFixed(2)}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Expand/Collapse Toggle */}
        <PressableScale onPress={() => toggleExpand(item.id)} style={styles.expandBtn}>
          <Text style={{ color: colors.textSecondary, fontSize: 12, fontWeight: '600' }}>
            {isExpanded ? 'Hide Items Details' : 'Show Items Details'}
          </Text>
          <Ionicons name={isExpanded ? 'chevron-up' : 'chevron-down'} size={14} color={colors.textSecondary} style={{ marginLeft: 4 }} />
        </PressableScale>

        {/* Action Buttons */}
        <View style={styles.actionsRow}>
          <PressableScale style={[styles.actionBtn, { borderColor: colors.border }]}>
            <Text style={[styles.actionBtnText, { color: colors.text }]}>Reorder</Text>
          </PressableScale>
          <PressableScale style={[styles.actionBtn, { backgroundColor: colors.primary, borderColor: colors.primary, marginLeft: SPACING.sm }]}>
            <Text style={[styles.actionBtnText, { color: '#FFFFFF' }]}>Track Order</Text>
          </PressableScale>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="My Orders" showBack />

      {/* Tabs list */}
      <View style={[styles.tabsContainer, { borderBottomColor: colors.border }]}>
        {[
          { id: 'all', label: 'All' },
          { id: 'active', label: 'Active' },
          { id: 'delivered', label: 'Delivered' },
          { id: 'cancelled', label: 'Cancelled' }
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <PressableScale
              key={tab.id}
              onPress={() => setActiveTab(tab.id)}
              style={[
                styles.tabItem,
                {
                  borderBottomColor: isActive ? colors.primary : 'transparent',
                }
              ]}
            >
              <Text
                style={[
                  styles.tabLabelText,
                  {
                    color: isActive ? colors.primary : colors.textSecondary,
                    fontWeight: isActive ? '700' : '500',
                  }
                ]}
              >
                {tab.label}
              </Text>
            </PressableScale>
          );
        })}
      </View>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="receipt-outline" size={70} color={colors.textSecondary} style={{ opacity: 0.5, marginBottom: SPACING.md }} />
          <Text style={[styles.emptyText, { color: colors.text }]}>No Orders Found</Text>
          <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
            You haven't placed any orders in this category yet.
          </Text>
          <PrimaryButton
            title="Browse Products"
            onPress={() => navigation.navigate('HomeStack')}
            style={styles.browseBtn}
          />
        </View>
      ) : (
        <FlatList
          data={filteredOrders}
          renderItem={renderOrderItem}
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
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderBottomWidth: 1.5,
  },
  tabItem: {
    paddingVertical: SPACING.md,
    flex: 1,
    alignItems: 'center',
    borderBottomWidth: 3,
  },
  tabLabelText: {
    fontSize: 13,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
  },
  orderCard: {
    borderWidth: 1,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
  },
  orderIdText: {
    fontSize: 14,
    fontWeight: '700',
  },
  orderDate: {
    fontSize: 11,
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADIUS.sm,
  },
  statusLabel: {
    fontSize: 10,
    fontWeight: '700',
  },
  cardSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SPACING.md,
  },
  summaryLabel: {
    fontSize: 11,
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: '800',
    marginTop: 2,
  },
  expandedItemsList: {
    borderTopWidth: 1,
    paddingVertical: SPACING.sm,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
  },
  itemImage: {
    width: 45,
    height: 45,
    borderRadius: 4,
    backgroundColor: '#F3F4F6',
  },
  itemInfo: {
    flex: 1,
    marginLeft: SPACING.sm,
  },
  itemName: {
    fontSize: 12,
    fontWeight: '700',
  },
  itemVariant: {
    fontSize: 10,
    marginTop: 1,
  },
  itemPrice: {
    fontSize: 12,
    fontWeight: '800',
    marginTop: 2,
  },
  expandBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: SPACING.sm,
  },
  actionBtn: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.sm,
    borderWidth: 1.5,
  },
  actionBtnText: {
    fontSize: 12,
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
  browseBtn: {
    marginTop: SPACING.xxl,
    width: 200,
  }
});
