import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PRODUCTS } from '../data/mockData';

const AishaContext = createContext();

const STORAGE_KEY = '@shopease_aisha_history';

const initialState = {
  messages: [],
  isLoading: false,
  isOpen: false,
};

const aishaReducer = (state, action) => {
  switch (action.type) {
    case 'OPEN_CHAT':
      return { ...state, isOpen: true };
    case 'CLOSE_CHAT':
      return { ...state, isOpen: false };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SEND_MESSAGE':
      return {
        ...state,
        messages: [...state.messages, action.payload],
      };
    case 'RECEIVE_MESSAGE':
      return {
        ...state,
        messages: [...state.messages, action.payload],
        isLoading: false,
      };
    case 'CLEAR_CHAT':
      return {
        ...state,
        messages: [],
      };
    case 'LOAD_HISTORY':
      return {
        ...state,
        messages: action.payload,
      };
    default:
      return state;
  }
};

export const AishaProvider = ({ children }) => {
  const [state, dispatch] = useReducer(aishaReducer, initialState);

  // Load chat history from AsyncStorage on mount
  useEffect(() => {
    const loadHistory = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          dispatch({ type: 'LOAD_HISTORY', payload: parsed });
        }
      } catch (err) {
        console.error('Failed to load chat history:', err);
      }
    };
    loadHistory();
  }, []);

  // Save chat history to AsyncStorage whenever messages change
  const saveHistory = async (messages) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch (err) {
      console.error('Failed to save chat history:', err);
    }
  };

  const openChat = () => dispatch({ type: 'OPEN_CHAT' });
  const closeChat = () => dispatch({ type: 'CLOSE_CHAT' });
  const setLoading = (loading) => dispatch({ type: 'SET_LOADING', payload: loading });

  const sendMessage = (text, isUser = true) => {
    const newMessage = {
      id: Date.now().toString(),
      text,
      isUser,
      timestamp: new Date(),
      products: [],
      showAvatar: !isUser,
    };

    dispatch({ type: 'SEND_MESSAGE', payload: newMessage });
    
    // Save to storage
    const updatedMessages = [...state.messages, newMessage];
    saveHistory(updatedMessages);
  };

  const receiveMessage = (text, recommendedProducts = []) => {
    // Map product recommendation details from product catalog
    const resolvedProducts = recommendedProducts
      .map((rec) => {
        const prod = PRODUCTS.find((p) => p.id === rec.id);
        if (prod) {
          return {
            ...prod,
            reason: rec.reason || '',
          };
        }
        return null;
      })
      .filter(Boolean);

    const newMessage = {
      id: Date.now().toString(),
      text,
      isUser: false,
      timestamp: new Date(),
      products: resolvedProducts,
      showAvatar: true,
    };

    dispatch({ type: 'RECEIVE_MESSAGE', payload: newMessage });

    // Save to storage
    const updatedMessages = [...state.messages, newMessage];
    saveHistory(updatedMessages);
  };

  const clearChat = async () => {
    dispatch({ type: 'CLEAR_CHAT' });
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      console.error('Failed to clear chat history:', err);
    }
  };

  return (
    <AishaContext.Provider
      value={{
        state,
        openChat,
        closeChat,
        setLoading,
        sendMessage,
        receiveMessage,
        clearChat,
      }}
    >
      {children}
    </AishaContext.Provider>
  );
};

export const useAisha = () => {
  const context = useContext(AishaContext);
  if (!context) {
    throw new Error('useAisha must be used within an AishaProvider');
  }
  return context;
};
