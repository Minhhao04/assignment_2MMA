import { create } from 'zustand';
import { Product } from '../types/product';
import { FavoritesState } from '../types/cart';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favorites: [],
  
  addToFavorites: (product) => {
    const favorites = get().favorites;
    if (!favorites.find(item => item.id === product.id)) {
      const newFavorites = [...favorites, product];
      set({ favorites: newFavorites });
      AsyncStorage.setItem('favorites', JSON.stringify(newFavorites));
    }
  },
  
  removeFromFavorites: (productId) => {
    const newFavorites = get().favorites.filter(item => item.id !== productId);
    set({ favorites: newFavorites });
    AsyncStorage.setItem('favorites', JSON.stringify(newFavorites));
  },
  
  isFavorite: (productId) => {
    return get().favorites.some(item => item.id === productId);
  },
  
  loadFavorites: async () => {
    try {
      const favoritesData = await AsyncStorage.getItem('favorites');
      if (favoritesData) {
        set({ favorites: JSON.parse(favoritesData) });
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  }
}));