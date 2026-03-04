import { Image } from 'expo-image';

// Image cache configuration
export const IMAGE_CACHE_CONFIG = {
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
  maxSize: 50 * 1024 * 1024, // 50 MB
};

// Preload images for better performance
export const preloadImages = async (imageUrls: string[]): Promise<void> => {
  try {
    await Promise.all(
      imageUrls.map((url) =>
        Image.prefetch(url, {
          cachePolicy: 'memory-disk',
        })
      )
    );
  } catch (error) {
    console.warn('Failed to preload images:', error);
  }
};

// Clear image cache
export const clearImageCache = async (): Promise<void> => {
  try {
    await Image.clearDiskCache();
    await Image.clearMemoryCache();
  } catch (error) {
    console.warn('Failed to clear image cache:', error);
  }
};

// Get cache size
export const getCacheSize = async (): Promise<number> => {
  try {
    const size = await Image.getCachePathAsync('default');
    return size ? 1 : 0; // Simplified - actual implementation would check file size
  } catch (error) {
    console.warn('Failed to get cache size:', error);
    return 0;
  }
};

// Default placeholder for images
export const DEFAULT_PLACEHOLDER = 'https://via.placeholder.com/400x300?text=Diamond';

// Blurhash placeholder (can be customized per image)
export const DEFAULT_BLURHASH = 'LKO2?U%2Tw=w]~RBVZRi};RPxuwH';