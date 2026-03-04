// Color palette interface
export interface ColorPalette {
  primary: string;
  primaryDark: string;
  primaryLight: string;
  secondary: string;
  secondaryDark: string;
  secondaryLight: string;
  accent: string;
  accentDark: string;
  accentLight: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  border: string;
  error: string;
  success: string;
  warning: string;
  info: string;
  white: string;
  black: string;
}

// Light theme colors
export const LIGHT_THEME: ColorPalette = {
  primary: '#6366F1',        // Indigo
  primaryDark: '#4F46E5',
  primaryLight: '#818CF8',
  secondary: '#14B8A6',      // Teal
  secondaryDark: '#0D9488',
  secondaryLight: '#2DD4BF',
  accent: '#F59E0B',         // Gold
  accentDark: '#D97706',
  accentLight: '#FBBF24',
  background: '#F9FAFB',
  surface: '#FFFFFF',
  text: '#111827',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  error: '#EF4444',
  success: '#10B981',
  warning: '#F59E0B',
  info: '#3B82F6',
  white: '#FFFFFF',
  black: '#000000',
};

// Dark theme colors
export const DARK_THEME: ColorPalette = {
  primary: '#818CF8',
  primaryDark: '#6366F1',
  primaryLight: '#A5B4FC',
  secondary: '#2DD4BF',
  secondaryDark: '#14B8A6',
  secondaryLight: '#5EEAD4',
  accent: '#FBBF24',
  accentDark: '#F59E0B',
  accentLight: '#FCD34D',
  background: '#111827',
  surface: '#1F2937',
  text: '#F9FAFB',
  textSecondary: '#9CA3AF',
  border: '#374151',
  error: '#F87171',
  success: '#34D399',
  warning: '#FBBF24',
  info: '#60A5FA',
  white: '#FFFFFF',
  black: '#000000',
};

// Gradient configurations
export const GRADIENTS = {
  primary: ['#6366F1', '#8B5CF6'],
  secondary: ['#14B8A6', '#06B6D4'],
  accent: ['#F59E0B', '#EF4444'],
  success: ['#10B981', '#059669'],
  error: ['#EF4444', '#DC2626'],
  info: ['#3B82F6', '#2563EB'],
  surface: ['#FFFFFF', '#F9FAFB'], // Very subtle gradient for surface
};

// Status color mappings
export type BidStatus = 'active' | 'winning' | 'outbid' | 'closed' | 'pending' | 'draft';

export const getStatusColor = (status: BidStatus, theme: ColorPalette): string => {
  switch (status) {
    case 'winning':
      return theme.success;
    case 'outbid':
      return theme.error;
    case 'active':
      return theme.info;
    case 'closed':
      return theme.textSecondary;
    case 'pending':
      return theme.warning;
    default:
      return theme.textSecondary;
  }
};

// Opacity helpers
export const withOpacity = (color: string, opacity: number): string => {
  // Simple opacity helper - assumes hex colors
  const hex = color.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};