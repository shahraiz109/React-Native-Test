import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = '@favorites';

export const storage = {
  // Get all favorites
  getFavorites: async (): Promise<number[]> => {
    try {
      const favorites = await AsyncStorage.getItem(FAVORITES_KEY);
      return favorites ? JSON.parse(favorites) : [];
    } catch (error) {
      console.error('Error getting favorites:', error);
      return [];
    }
  },

  // Add to favorites
  addFavorite: async (productId: number): Promise<void> => {
    try {
      const favorites = await storage.getFavorites();
      if (!favorites.includes(productId)) {
        favorites.push(productId);
        await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      }
    } catch (error) {
      console.error('Error adding favorite:', error);
    }
  },

  // Remove from favorites
  removeFavorite: async (productId: number): Promise<void> => {
    try {
      const favorites = await storage.getFavorites();
      const updatedFavorites = favorites.filter((id) => id !== productId);
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  },

  // Check if product is favorite
  isFavorite: async (productId: number): Promise<boolean> => {
    try {
      const favorites = await storage.getFavorites();
      return favorites.includes(productId);
    } catch (error) {
      console.error('Error checking favorite:', error);
      return false;
    }
  },
};

