import React, { createContext, useReducer, useContext } from 'react';

const ShopContext = createContext();

const initialState = {
  cart: [],
  builderParts: {
    cpu: null,
    motherboard: null,
    ram: null,
    gpu: null,
    case: null,
    psu: null,
  },
};

function shopReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }],
      };
    }
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload),
      };
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item
        ),
      };
    case 'SELECT_BUILDER_PART':
      return {
        ...state,
        builderParts: {
          ...state.builderParts,
          [action.payload.category]: action.payload.product,
        },
      };
    case 'REMOVE_BUILDER_PART':
      return {
        ...state,
        builderParts: {
          ...state.builderParts,
          [action.payload.category]: null,
        },
      };
    case 'ADD_BUILD_TO_CART':
      // Flatten builder parts into cart items
      const buildItems = Object.values(state.builderParts)
        .filter(part => part !== null)
        .map(part => ({ ...part, quantity: 1 }));
      
      // Basic merge - for production we'd want to handle existing cart items better
      return {
        ...state,
        cart: [...state.cart, ...buildItems],
        builderParts: initialState.builderParts // Reset builder after adding to cart
      };
    default:
      return state;
  }
}

export function ShopProvider({ children }) {
  const [state, dispatch] = useReducer(shopReducer, initialState);

  // Helper selectors
  const cartTotal = state.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartCount = state.cart.reduce((count, item) => count + item.quantity, 0);
  
  const builderTotal = Object.values(state.builderParts)
    .filter(Boolean)
    .reduce((total, part) => total + part.price, 0);

  return (
    <ShopContext.Provider value={{ 
      state, 
      dispatch,
      cartTotal,
      cartCount,
      builderTotal
    }}>
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  return useContext(ShopContext);
}
