import { BidStatus } from '../../theme/colors';

// Icon configuration interface
export interface IconConfig {
  name: string;
  family: 'MaterialCommunityIcons' | 'Ionicons' | 'FontAwesome5' | 'MaterialIcons';
  size?: number;
  color?: string;
}

// Tab bar icon configurations
export const TAB_ICONS: Record<string, IconConfig> = {
  diamonds: {
    name: 'diamond-stone',
    family: 'MaterialCommunityIcons',
    size: 24,
  },
  bids: {
    name: 'gavel',
    family: 'MaterialCommunityIcons',
    size: 24,
  },
  results: {
    name: 'trophy',
    family: 'Ionicons',
    size: 24,
  },
  profile: {
    name: 'person',
    family: 'Ionicons',
    size: 24,
  },
  users: {
    name: 'people',
    family: 'Ionicons',
    size: 24,
  },
};

// Bid status icon configurations
export const BID_STATUS_ICONS: Record<BidStatus, IconConfig> = {
  active: {
    name: 'time-outline',
    family: 'Ionicons',
    size: 20,
  },
  winning: {
    name: 'checkmark-circle',
    family: 'Ionicons',
    size: 20,
  },
  outbid: {
    name: 'close-circle',
    family: 'Ionicons',
    size: 20,
  },
  closed: {
    name: 'lock-closed',
    family: 'Ionicons',
    size: 20,
  },
  pending: {
    name: 'hourglass-outline',
    family: 'Ionicons',
    size: 20,
  },
  draft: {
    name: 'create-outline',
    family: 'Ionicons',
    size: 20,
  },
};

// Action icon configurations
export const ACTION_ICONS = {
  add: {
    name: 'add-circle',
    family: 'Ionicons' as const,
    size: 24,
  },
  edit: {
    name: 'pencil',
    family: 'MaterialCommunityIcons' as const,
    size: 24,
  },
  delete: {
    name: 'trash',
    family: 'Ionicons' as const,
    size: 24,
  },
  search: {
    name: 'search',
    family: 'Ionicons' as const,
    size: 24,
  },
  filter: {
    name: 'filter',
    family: 'Ionicons' as const,
    size: 24,
  },
  refresh: {
    name: 'refresh',
    family: 'Ionicons' as const,
    size: 24,
  },
  close: {
    name: 'close',
    family: 'Ionicons' as const,
    size: 24,
  },
  back: {
    name: 'arrow-back',
    family: 'Ionicons' as const,
    size: 24,
  },
  logout: {
    name: 'log-out-outline',
    family: 'Ionicons' as const,
    size: 24,
  },
  settings: {
    name: 'settings-outline',
    family: 'Ionicons' as const,
    size: 24,
  },
  theme: {
    name: 'moon-outline',
    family: 'Ionicons' as const,
    size: 24,
  },
};