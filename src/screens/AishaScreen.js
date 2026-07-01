import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  StatusBar,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolateColor,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '../context/AppContext';
import { useAisha } from '../context/AishaContext';
import { ChatBubble } from '../components/ChatBubble';
import { TypingIndicator } from '../components/TypingIndicator';
import { AishaQuickReplies, getContextualChips } from '../components/AishaQuickReplies';
import { PressableScale } from '../components/Button';
import { sendMessageToAisha } from '../services/aishaService';
import { PRODUCTS } from '../data/mockData';
import { SPACING, RADIUS, TYPOGRAPHY, GRADIENTS, SHADOWS } from '../utils/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const AishaScreen = ({ navigation }) => {
  const { colors, state: appState } = useApp();
  const { state: aishaState, sendMessage, receiveMessage, setLoading, clearChat } = useAisha();

  const [inputText, setInputText] = useState('');
  const flatListRef = useRef(null);

  // Focus border color animation values
  const focusValue = useSharedValue(0);
  // Send button press scale value
  const sendScale = useSharedValue(1);

  // Pre-populate with welcome message on first open if empty
  useEffect(() => {
    if (aishaState.messages.length === 0) {
      receiveMessage(
        "Hi! I'm Aisha, your ShopEase assistant 👋\nI can help you find products, compare items, get recommendations, and more. What are you looking for today?",
        []
      );
    }
  }, []);

  // Scroll to bottom when messages list size changes
  useEffect(() => {
    setTimeout(() => {
      if (flatListRef.current) {
        flatListRef.current.scrollToOffset({ offset: 0, animated: true });
      }
    }, 150);
  }, [aishaState.messages, aishaState.isLoading]);

  // Input glow style on focus
  const handleFocus = () => {
    focusValue.value = withTiming(1, { duration: 250 });
  };

  const handleBlur = () => {
    focusValue.value = withTiming(0, { duration: 250 });
  };

  const animatedInputStyle = useAnimatedStyle(() => {
    const borderColor = interpolateColor(
      focusValue.value,
      [0, 1],
      [colors.border, colors.primary]
    );
    return {
      borderColor,
    };
  });

  // Send button press scale spring
  const handleSendPressIn = () => {
    sendScale.value = withSpring(0.92, { damping: 10, stiffness: 200 });
  };

  const handleSendPressOut = () => {
    sendScale.value = withSpring(1.0, { damping: 10, stiffness: 200 });
  };

  const sendAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: sendScale.value }],
  }));

  // Send message handler
  const handleSend = async (textToSend) => {
    const text = (textToSend || inputText).trim();
    if (!text) return;

    // 1. Instantly display user's message
    sendMessage(text, true);
    setInputText('');

    // 2. Trigger loading typing indicator
    setLoading(true);

    try {
      // 3. Make API call to Anthropic Claude service (passes current history + catalog PRODUCTS)
      const currentHistory = [...aishaState.messages];
      const response = await sendMessageToAisha(text, currentHistory, PRODUCTS);

      // 4. Update state with Aisha response
      receiveMessage(response.message, response.products);
    } catch (err) {
      console.error(err);
      // 5. Handle errors gracefully
      receiveMessage("Oops! I'm having trouble connecting. Please try again 🙏", []);
    } finally {
      setLoading(false);
    }
  };

  // Determine whether to show quick replies (when last message is from Aisha and loading is false)
  const lastMsg = aishaState.messages[aishaState.messages.length - 1];
  const showChips =
    !aishaState.isLoading &&
    aishaState.messages.length > 0 &&
    !lastMsg.isUser;
  
  const currentChips = getContextualChips(lastMsg?.text);

  // Invert the messages array for the inverted FlatList (index 0 will be at the bottom)
  const invertedMessages = [...aishaState.messages].reverse();

  const getFormattedDate = (date) => {
    if (!date) return 'Today';
    const d = new Date(date);
    return d.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" />

      {/* Header bar matching Dark Surface theme */}
      <View style={[styles.header, { backgroundColor: colors.darkSurface }]}>
        <View style={styles.headerLeft}>
          <PressableScale onPress={() => navigation.goBack()} style={styles.closeBtn}>
            <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
          </PressableScale>
        </View>

        <View style={styles.headerCenter}>
          <View style={styles.avatarWrapper}>
            <LinearGradient
              colors={GRADIENTS.primary}
              style={styles.avatar}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="sparkles" size={14} color="#FFFFFF" />
            </LinearGradient>
          </View>
          <View style={styles.titleWrapper}>
            <Text style={styles.headerTitle}>Aisha</Text>
            <Text style={styles.headerSubtitle}>AI Shopping Assistant</Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          <PressableScale onPress={clearChat} style={styles.clearBtn}>
            <Ionicons name="trash-outline" size={22} color="#FFFFFF" />
          </PressableScale>
        </View>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flexContainer}
      >
        {/* Messages List Area */}
        <FlatList
          ref={flatListRef}
          data={invertedMessages}
          renderItem={({ item, index }) => (
            <ChatBubble
              message={item}
              isUser={item.isUser}
              showAvatar={item.showAvatar}
              timestamp={item.timestamp}
            />
          )}
          keyExtractor={(item) => item.id}
          inverted
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.flatListContent}
          ListFooterComponent={() => (
            // Conversation start date label at the top of the conversation (which is the footer of inverted list)
            aishaState.messages.length > 0 ? (
              <View style={styles.dateSeparator}>
                <Text style={[styles.dateText, { color: colors.textSecondary }]}>
                  Conversation Started • {getFormattedDate(aishaState.messages[0]?.timestamp)}
                </Text>
              </View>
            ) : null
          )}
          ListHeaderComponent={() => (
            // Typing indicator at the bottom (which is the header of inverted list)
            aishaState.isLoading ? <TypingIndicator /> : null
          )}
        />

        {/* Dynamic Quick Reply Chips */}
        {showChips && (
          <AishaQuickReplies
            currentChips={currentChips}
            onSelectChip={handleSend}
          />
        )}

        {/* Input Bar */}
        <View style={[styles.inputBar, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
          <Animated.View
            style={[
              styles.inputWrapper,
              { backgroundColor: colors.inputBg },
              animatedInputStyle,
            ]}
          >
            <TextInput
              placeholder="Ask Aisha anything..."
              placeholderTextColor={colors.textSecondary}
              value={inputText}
              onChangeText={setInputText}
              onFocus={handleFocus}
              onBlur={handleBlur}
              style={[styles.input, { color: colors.text }]}
              multiline
              maxLength={200}
            />
          </Animated.View>

          {/* Send Button */}
          <Animated.View style={sendAnimatedStyle}>
            <PressableScale
              onPressIn={handleSendPressIn}
              onPressOut={handleSendPressOut}
              onPress={() => handleSend()}
              disabled={!inputText.trim()}
              style={styles.sendOuter}
            >
              <LinearGradient
                colors={inputText.trim() ? GRADIENTS.primary : [colors.border, colors.border]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.sendGradient}
              >
                <Ionicons name="send" size={18} color="#FFFFFF" />
              </LinearGradient>
            </PressableScale>
          </Animated.View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flexContainer: {
    flex: 1,
  },
  header: {
    height: 65,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
  },
  headerLeft: {
    width: 40,
    alignItems: 'flex-start',
  },
  closeBtn: {
    padding: SPACING.xs,
  },
  headerCenter: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarWrapper: {
    width: 32,
    height: 32,
    borderRadius: 16,
    overflow: 'hidden',
    marginRight: SPACING.sm,
  },
  avatar: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleWrapper: {
    justifyContent: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    lineHeight: 18,
  },
  headerSubtitle: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 10,
    fontWeight: '500',
  },
  headerRight: {
    width: 40,
    alignItems: 'flex-end',
  },
  clearBtn: {
    padding: SPACING.xs,
  },
  flatListContent: {
    padding: 16,
  },
  dateSeparator: {
    alignItems: 'center',
    marginVertical: SPACING.lg,
  },
  dateText: {
    fontSize: 11,
    fontWeight: '600',
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
  },
  inputWrapper: {
    flex: 1,
    borderRadius: 24,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: SPACING.sm,
    maxHeight: 100,
  },
  input: {
    fontSize: 14,
    paddingVertical: 4,
    textAlignVertical: 'top',
  },
  sendOuter: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
  },
  sendGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
