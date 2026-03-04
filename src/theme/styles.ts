import { StyleSheet, ViewStyle, TextStyle, Platform } from 'react-native';
import { ColorPalette, withOpacity } from './colors';

// Glassmorphism style generator
export const createGlassmorphismStyle = (theme: ColorPalette, opacity: number = 0.1): ViewStyle => ({
  backgroundColor: withOpacity(theme.surface, opacity),
  borderRadius: 16,
  borderWidth: 1,
  borderColor: withOpacity(theme.border, 0.2),
  overflow: 'hidden',
});

// Shadow and elevation utilities
export const createShadowStyle = (elevation: number = 5): ViewStyle => {
  if (Platform.OS === 'ios') {
    return {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: elevation / 2 },
      shadowOpacity: 0.1 + (elevation * 0.02),
      shadowRadius: elevation,
    };
  } else {
    return {
      elevation,
    };
  }
};

// Common shadow presets
export const SHADOWS = {
  small: createShadowStyle(2),
  medium: createShadowStyle(5),
  large: createShadowStyle(10),
};

// Rounded corner utilities
export const BORDER_RADIUS = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

// Spacing utilities
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Font Size utilities
export const FONT_SIZE = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 24,
  xxl: 32,
};

// Font Weight utilities
export const FONT_WEIGHT = {
  regular: '400' as const,
  medium: '500' as const,
  bold: '700' as const,
};

// Typography styles
export const createTypographyStyles = (theme: ColorPalette) => StyleSheet.create({
  h1: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.text,
    marginBottom: SPACING.md,
  } as TextStyle,
  h2: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.text,
    marginBottom: SPACING.sm,
  } as TextStyle,
  h3: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.text,
    marginBottom: SPACING.sm,
  } as TextStyle,
  body: {
    fontSize: 16,
    color: theme.text,
    lineHeight: 24,
  } as TextStyle,
  bodySecondary: {
    fontSize: 14,
    color: theme.textSecondary,
    lineHeight: 20,
  } as TextStyle,
  caption: {
    fontSize: 12,
    color: theme.textSecondary,
    lineHeight: 16,
  } as TextStyle,
  button: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.white,
  } as TextStyle,
});

// Card style generator
export const createCardStyle = (theme: ColorPalette): ViewStyle => ({
  backgroundColor: theme.surface,
  borderRadius: BORDER_RADIUS.lg,
  padding: SPACING.md,
  ...SHADOWS.medium,
});

// Button style generator
export const createButtonStyle = (theme: ColorPalette, variant: 'primary' | 'secondary' | 'outline' = 'primary'): ViewStyle => {
  const baseStyle: ViewStyle = {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.small,
  };

  switch (variant) {
    case 'primary':
      return {
        ...baseStyle,
        backgroundColor: theme.primary,
      };
    case 'secondary':
      return {
        ...baseStyle,
        backgroundColor: theme.secondary,
      };
    case 'outline':
      return {
        ...baseStyle,
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: theme.primary,
        shadowOpacity: 0,
        elevation: 0,
      };
    default:
      return baseStyle;
  }
};

// Input style generator
export const createInputStyle = (theme: ColorPalette): TextStyle => ({
  backgroundColor: theme.surface,
  borderWidth: 1,
  borderColor: theme.border,
  borderRadius: BORDER_RADIUS.md,
  paddingVertical: SPACING.md,
  paddingHorizontal: SPACING.md,
  fontSize: 16,
  color: theme.text,
});

// Container styles
export const createContainerStyles = (theme: ColorPalette) => StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.background,
  } as ViewStyle,
  container: {
    flex: 1,
    padding: SPACING.md,
  } as ViewStyle,
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,
  spaceBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,
});

// Badge style generator
export const createBadgeStyle = (theme: ColorPalette, color: string): ViewStyle => ({
  backgroundColor: withOpacity(color, 0.1),
  borderRadius: BORDER_RADIUS.full,
  paddingVertical: SPACING.xs,
  paddingHorizontal: SPACING.sm,
  alignSelf: 'flex-start',
});

// Divider style
export const createDividerStyle = (theme: ColorPalette): ViewStyle => ({
  height: 1,
  backgroundColor: theme.border,
  marginVertical: SPACING.md,
});