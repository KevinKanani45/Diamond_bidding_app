import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SkeletonLoader } from './SkeletonLoader';
import { useTheme } from '../../context/ThemeContext';
import { SPACING, BORDER_RADIUS, SHADOWS } from '../../theme/styles';

export const CardSkeleton: React.FC = () => {
  const { theme } = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.surface }, SHADOWS.medium]}>
      <SkeletonLoader width="100%" height={200} borderRadius={BORDER_RADIUS.md} />
      <View style={styles.content}>
        <SkeletonLoader width="70%" height={24} style={styles.title} />
        <SkeletonLoader width="100%" height={16} style={styles.description} />
        <SkeletonLoader width="100%" height={16} style={styles.description} />
        <View style={styles.footer}>
          <SkeletonLoader width="40%" height={20} />
          <SkeletonLoader width="30%" height={32} borderRadius={BORDER_RADIUS.md} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.md,
    overflow: 'hidden',
  },
  content: {
    padding: SPACING.md,
  },
  title: {
    marginBottom: SPACING.sm,
  },
  description: {
    marginBottom: SPACING.xs,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.md,
  },
});