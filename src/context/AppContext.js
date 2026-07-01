import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { shopReducer, initialState } from './ShopReducer';
import { COLORS, SHADOWS } from '../utils/theme';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(shopReducer, initialState);

  // Active theme helper
  const activeColors = COLORS[state.theme];
  const activeShadows = SHADOWS[state.theme];

  // Helper actions
  const toggleTheme = () => dispatch({ type: 'TOGGLE_THEME' });
  const login = (user) => dispatch({ type: 'LOGIN', payload: user });
  const register = (user) => dispatch({ type: 'REGISTER', payload: user });
  const logout = () => dispatch({ type: 'LOGOUT' });
  const addToCart = (product, quantity, selectedColor, selectedSize) =>
    dispatch({ type: 'ADD_TO_CART', payload: { product, quantity, selectedColor, selectedSize } });
  const removeFromCart = (productId, selectedColor, selectedSize) =>
    dispatch({ type: 'REMOVE_FROM_CART', payload: { productId, selectedColor, selectedSize } });
  const updateQuantity = (productId, selectedColor, selectedSize, quantity) =>
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, selectedColor, selectedSize, quantity } });
  const toggleFavorite = (productId) => dispatch({ type: 'TOGGLE_FAVORITE', payload: productId });
  const applyCoupon = (coupon) => dispatch({ type: 'APPLY_COUPON', payload: coupon });
  const removeCoupon = () => dispatch({ type: 'REMOVE_COUPON' });
  const placeOrder = (address, paymentMethod, summary) =>
    dispatch({ type: 'PLACE_ORDER', payload: { address, paymentMethod, summary } });

  // Pre-populate with a mock user for convenience
  useEffect(() => {
    login({ name: 'Alex Smith', email: 'alex.smith@shopease.com' });
  }, []);

  return (
    <AppContext.Provider
      value={{
        state,
        colors: activeColors,
        shadows: activeShadows,
        toggleTheme,
        login,
        register,
        logout,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleFavorite,
        applyCoupon,
        removeCoupon,
        placeOrder,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
