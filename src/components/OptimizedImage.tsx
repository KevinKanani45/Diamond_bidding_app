import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { Image, ImageContentFit } from 'expo-image';
import { DEFAULT_PLACEHOLDER, DEFAULT_BLURHASH } from '../utils/imageCache';

interface OptimizedImageProps {
  source: string | number | null | undefined;
  style?: ViewStyle;
  contentFit?: ImageContentFit;
  placeholder?: string;
  blurhash?: string;
}

export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  source,
  style,
  contentFit = 'cover',
  placeholder = DEFAULT_PLACEHOLDER,
  blurhash = DEFAULT_BLURHASH,
}) => {
  // If source is a number (local require), use it directly. 
  // If it's a string, use it as a URI.
  // If null/undefined, use placeholder logic (which is likely a string URI).
  
  const finalSource = source 
    ? (typeof source === 'number' ? source : { uri: source })
    : { uri: placeholder };

  return (
    <Image
      source={finalSource}
      style={[styles.image, style] as any}
      contentFit={contentFit}
      placeholder={typeof source === 'string' ? blurhash : undefined}
      transition={300}
      cachePolicy="memory-disk"
    />
  );
};

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: 200,
  },
});