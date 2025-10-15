import { useState, useEffect, useCallback } from 'react';
import { storage } from '../utils/storage';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  // Load favorites on mount
  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    setLoading(true);
    const favs = await storage.getFavorites();
    setFavorites(favs);
    setLoading(false);
  };

  const toggleFavorite = useCallback(async (productId: number) => {
    const isFav = favorites.includes(productId);
    
    if (isFav) {
      await storage.removeFavorite(productId);
      setFavorites((prev) => prev.filter((id) => id !== productId));
    } else {
      await storage.addFavorite(productId);
      setFavorites((prev) => [...prev, productId]);
    }
  }, [favorites]);

  const isFavorite = useCallback(
    (productId: number) => favorites.includes(productId),
    [favorites]
  );

  return {
    favorites,
    loading,
    toggleFavorite,
    isFavorite,
  };
};

