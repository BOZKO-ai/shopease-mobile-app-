export const initialState = {
  theme: 'light',
  user: null, // { name: 'Alex Smith', email: 'alex@example.com' } or null
  cart: [], // { product, quantity, selectedColor, selectedSize }
  favorites: [], // Array of product.id
  appliedCoupon: null, // Coupon object
  orders: [], // Array of completed orders
};

export const shopReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return {
        ...state,
        theme: state.theme === 'light' ? 'dark' : 'light',
      };
    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
      };
    case 'REGISTER':
      return {
        ...state,
        user: action.payload,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        cart: [],
        favorites: [],
        appliedCoupon: null,
      };
    case 'ADD_TO_CART': {
      const { product, quantity, selectedColor, selectedSize } = action.payload;
      const existingItemIndex = state.cart.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize
      );

      let newCart = [...state.cart];
      if (existingItemIndex > -1) {
        newCart[existingItemIndex] = {
          ...newCart[existingItemIndex],
          quantity: newCart[existingItemIndex].quantity + quantity,
        };
      } else {
        newCart.push({ product, quantity, selectedColor, selectedSize });
      }

      return {
        ...state,
        cart: newCart,
      };
    }
    case 'REMOVE_FROM_CART': {
      const { productId, selectedColor, selectedSize } = action.payload;
      const newCart = state.cart.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedColor === selectedColor &&
            item.selectedSize === selectedSize
          )
      );
      return {
        ...state,
        cart: newCart,
      };
    }
    case 'UPDATE_QUANTITY': {
      const { productId, selectedColor, selectedSize, quantity } = action.payload;
      const newCart = state.cart.map((item) => {
        if (
          item.product.id === productId &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize
        ) {
          return { ...item, quantity: Math.max(1, quantity) };
        }
        return item;
      });
      return {
        ...state,
        cart: newCart,
      };
    }
    case 'TOGGLE_FAVORITE': {
      const productId = action.payload;
      const isFavorite = state.favorites.includes(productId);
      const newFavorites = isFavorite
        ? state.favorites.filter((id) => id !== productId)
        : [...state.favorites, productId];
      return {
        ...state,
        favorites: newFavorites,
      };
    }
    case 'APPLY_COUPON': {
      return {
        ...state,
        appliedCoupon: action.payload,
      };
    }
    case 'REMOVE_COUPON': {
      return {
        ...state,
        appliedCoupon: null,
      };
    }
    case 'PLACE_ORDER': {
      const newOrder = {
        id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toISOString().split('T')[0],
        items: [...state.cart],
        summary: action.payload.summary, // { subtotal, discount, delivery, total }
        address: action.payload.address,
        paymentMethod: action.payload.paymentMethod,
        status: 'pending',
      };
      return {
        ...state,
        orders: [newOrder, ...state.orders],
        cart: [],
        appliedCoupon: null,
      };
    }
    default:
      return state;
  }
};
