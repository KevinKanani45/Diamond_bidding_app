import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { BidStatus, getStatusColor } from '../../theme/colors';
import { BID_STATUS_ICONS } from './IconConfig';

interface StatusIconProps {
  status: BidStatus;
  size?: number;
}

export const StatusIcon: React.FC<StatusIconProps> = ({ status, size }) => {
  const { theme } = useTheme();
  
  // Fallback to 'pending' if status is undefined or invalid
  const validStatus = BID_STATUS_ICONS[status] ? status : 'pending';
  
  const iconConfig = BID_STATUS_ICONS[validStatus];
  const color = getStatusColor(validStatus, theme);
  const iconSize = size || iconConfig.size || 20;

  return (
    <View style={styles.container}>
      <Ionicons
        name={iconConfig.name as any}
        size={iconSize}
        color={color}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});