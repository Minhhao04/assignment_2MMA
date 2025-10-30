import { create } from 'zustand';
import { CartItem, CartState } from '../types/cart';
import { Product } from '@/types/product';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  
  addToCart: (product) => {
    const items = get().items;
    const existingItem = items.find(item => item.id === product.id);
    
    let newItems;
    if (existingItem) {
      newItems = items.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      newItems = [...items, { ...product, quantity: 1 }];
    }
    
    set({ items: newItems });
    AsyncStorage.setItem('cart', JSON.stringify(newItems));
  },
  
  removeFromCart: (productId) => {
    const newItems = get().items.filter(item => item.id !== productId);
    set({ items: newItems });
    AsyncStorage.setItem('cart', JSON.stringify(newItems));
  },
  
  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    
    const newItems = get().items.map(item =>
      item.id === productId ? { ...item, quantity } : item
    );
    set({ items: newItems });
    AsyncStorage.setItem('cart', JSON.stringify(newItems));
  },
  
  clearCart: () => {
    set({ items: [] });
    AsyncStorage.removeItem('cart');
  },
  
  getTotalPrice: () => {
    return get().items.reduce(
      (total, item) => total + (item.price * item.quantity),
      0
    );
  },
  
  getTotalItems: () => {
    return get().items.reduce((total, item) => total + item.quantity, 0);
  },
  
  loadCart: async () => {
    try {
      const cartData = await AsyncStorage.getItem('cart');
      if (cartData) {
        set({ items: JSON.parse(cartData) });
      }
    } catch (error) {
      console.error('Error loading cart:', error);
    }
  }
}));