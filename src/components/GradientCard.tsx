import React, { ReactNode } from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { GRADIENTS } from '../theme/colors';
import { BORDER_RADIUS, SHADOWS } from '../theme/styles';

interface GradientCardProps {
  children: ReactNode;
  colors?: any; // any to bypass readonly conflict
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'error' | 'info' | 'surface';
  style?: ViewStyle;
}

export const GradientCard: React.FC<GradientCardProps> = ({
  children,
  colors,
  variant = 'primary',
  style,
}) => {
  const gradientColors = colors || GRADIENTS[variant];

  return (
    <LinearGradient
      colors={gradientColors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.card, style]}
    >
      {children}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: BORDER_RADIUS.lg,
    padding: 16,
    ...SHADOWS.medium,
  },
});