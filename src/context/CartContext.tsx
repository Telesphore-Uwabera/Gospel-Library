import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { CartItem, Book } from '../types';

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: 'ADD_ITEM'; book: Book }
  | { type: 'REMOVE_ITEM'; bookId: string }
  | { type: 'CLEAR_CART' };

interface CartContextType {
  items: CartItem[];
  addItem: (book: Book) => void;
  removeItem: (bookId: string) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
  isInCart: (bookId: string) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const exists = state.items.find((i) => i.book.id === action.book.id);
      if (exists) return state;
      return { items: [...state.items, { book: action.book, quantity: 1 }] };
    }
    case 'REMOVE_ITEM':
      return { items: state.items.filter((i) => i.book.id !== action.bookId) };
    case 'CLEAR_CART':
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const stored = localStorage.getItem('cart');
  const initialState: CartState = stored ? JSON.parse(stored) : { items: [] };
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state));
  }, [state]);

  const total = state.items.reduce((sum, item) => sum + item.book.price * item.quantity, 0);
  const itemCount = state.items.length;
  const isInCart = (bookId: string) => state.items.some((i) => i.book.id === bookId);

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        addItem: (book) => dispatch({ type: 'ADD_ITEM', book }),
        removeItem: (bookId) => dispatch({ type: 'REMOVE_ITEM', bookId }),
        clearCart: () => dispatch({ type: 'CLEAR_CART' }),
        total,
        itemCount,
        isInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
