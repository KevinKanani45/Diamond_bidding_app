
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { Diamond } from '../../types';
import { OptimizedImage } from '../OptimizedImage';
import { StatusIcon } from '../icons/StatusIcon';
import { useTheme } from '../../context/ThemeContext';
import { SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS, SHADOWS, createInputStyle } from '../../theme/styles';

import { useAuth } from '../../context/AuthContext';

interface DiamondListItemProps {
    item: Diamond;
    onPlaceBid: (bidId: string, amount: number) => void;
    onDelete?: (diamondId: string) => void;
}

import { GradientCard } from '../GradientCard';

// Require the local assets
const BLUE_DIAMOND_IMAGE = require('../../../assets/Blue_diamond.png');
const WHITE_DIAMOND_IMAGE = require('../../../assets/white_diamonds.png');
const GREEN_DIAMOND_IMAGE = require('../../../assets/Green_diamond.png');
const CVD_DIAMOND_IMAGE = require('../../../assets/cvd.png');

export const DiamondListItem: React.FC<DiamondListItemProps> = ({ item, onPlaceBid, onDelete }) => {
    const { theme } = useTheme();
    const { state } = useAuth();
    const isAdmin = state.user?.role === 'admin';
    const [bidAmount, setBidAmount] = useState('');

    // Determine correct image source based on name if no remote image exists
    const name = item.name.toLowerCase();
    let localImage = null;

    if (name.includes('blue diamond')) {
        localImage = BLUE_DIAMOND_IMAGE;
    } else if (name.includes('white diamond')) {
        localImage = WHITE_DIAMOND_IMAGE;
    } else if (name.includes('green diamond')) {
        localImage = GREEN_DIAMOND_IMAGE;
    } else if (name.includes('cvd')) {
        localImage = CVD_DIAMOND_IMAGE;
    }

    const imageSource = item.images?.[0] || localImage;

    const handleBid = () => {
        const amount = parseFloat(bidAmount);
        if (isNaN(amount) || amount <= 0) {
            Alert.alert('Invalid Bid', 'Please enter a valid amount');
            return;
        }
        
        // Simple validation: bid must be higher than current bid or starting price
        const minBid = item.currentBid || item.startingPrice;
        if (amount <= minBid) {
             Alert.alert('Invalid Bid', `Bid must be higher than ₹${minBid}`);
             return;
        }

        if (!item.active_bid_id) {
             Alert.alert('Unavailable', 'There is no active auction for this diamond.');
             return;
        }

        onPlaceBid(item.active_bid_id, amount);
        setBidAmount(''); // Clear input after successful submission (optimistic)
    };

    return (
        <GradientCard style={styles.container} variant="surface">
            <View style={styles.imageContainer}>
                <OptimizedImage
                    source={imageSource}
                    style={styles.image}
                    contentFit="cover"
                />
                <View style={[styles.statusBadge, { backgroundColor: theme.surface }]}>
                     <StatusIcon status={item.status} size={14} />
                </View>
            </View>

            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>
                        {item.name}
                    </Text>
                    {/* Price moved to top right for balance, or kept below if requested. 
                        User previously asked "remove one near to diamond name", so keeping it separate.
                        But standard polished UI often has price on top right.
                        Let's stick to the "below description" request but make it look good.
                    */}
                </View>
                
                <Text style={[styles.description, { color: theme.textSecondary }]} numberOfLines={2}>
                    {item.description || 'No description available'}
                </Text>

                <View style={styles.footer}>
                     <Text style={[styles.priceLabel, { color: theme.textSecondary }]}>
                        Current Price
                    </Text>
                    <Text style={[styles.price, { color: theme.primary }]}>
                        ₹{(item.currentBid || item.base_price || item.startingPrice || 0).toLocaleString()}
                    </Text>
                </View>

                {/* Inline Bidding Section - Hide for Admin */}
                {!isAdmin && (
                    <View style={styles.bidSection}>
                        <TextInput
                            style={[
                                styles.input, 
                                { 
                                    backgroundColor: theme.background, 
                                    color: theme.text,
                                    borderColor: theme.border
                                }
                            ]}
                            placeholder="Amount"
                            placeholderTextColor={theme.textSecondary}
                            keyboardType="numeric"
                            value={bidAmount}
                            onChangeText={setBidAmount}
                        />
                        <TouchableOpacity 
                            style={[styles.bidButton, { backgroundColor: theme.primary }]}
                            onPress={handleBid}
                        >
                            <Text style={styles.bidButtonText}>Bid</Text>
                        </TouchableOpacity>
                    </View>
                )}

                {isAdmin && (
                    <View style={styles.adminSection}>
                        <TouchableOpacity 
                            style={[styles.deleteButton, { backgroundColor: theme.error + '15' }]}
                            onPress={() => onDelete && onDelete(item.id)}
                        >
                            <Text style={[styles.deleteButtonText, { color: theme.error }]}>Delete Diamond</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </GradientCard>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        padding: 0,
        marginBottom: SPACING.sm, // Reduced margin
        overflow: 'hidden',
        borderWidth: 0,
        // Removed minHeight to allow complete compaction
    },
    imageContainer: {
        width: 100, // Reduced width to bring text closer
        height: 100, // Fixed square height matching typical content
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    statusBadge: {
        position: 'absolute',
        top: 4,
        left: 4,
        padding: 2,
        borderRadius: 6,
        ...SHADOWS.small,
    },
    content: {
        flex: 1,
        padding: 8, // Tighter padding
        justifyContent: 'center', // Center vertically if content is short
    },
    header: {
        marginBottom: 0,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 2,
    },
    title: {
        fontSize: FONT_SIZE.sm, // Slightly smaller for compact look
        fontWeight: '700',
        letterSpacing: 0.5,
        flex: 1,
    },
    price: {
        fontSize: FONT_SIZE.md, // Compact bold price
        fontWeight: '800',
    },
    description: {
        fontSize: 10, // Very small
        color: '#666',
        marginTop: 2,
        marginBottom: 2,
        lineHeight: 14,
    },
    footer: {
        marginTop: 0,
        marginBottom: 2, // Almost no gap
    },
    priceLabel: {
        fontSize: 9,
        textTransform: 'uppercase',
        fontWeight: '600',
        color: '#888',
    },
    bidSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 2,
    },
    input: {
        flex: 1,
        height: 32, // Compact input
        borderWidth: 1,
        borderRadius: BORDER_RADIUS.sm,
        paddingHorizontal: 6,
        fontSize: 11,
    },
    bidButton: {
        height: 32,
        paddingHorizontal: 12,
        borderRadius: BORDER_RADIUS.sm,
        justifyContent: 'center',
        alignItems: 'center',
        minWidth: 50,
    },
    bidButtonText: {
        color: '#FFFFFF',
        fontSize: 11,
        fontWeight: 'bold',
    },
    adminSection: {
        marginTop: 2, // Minimal gap from price
        alignItems: 'flex-start',
    },
    basePrice: {
        fontSize: FONT_SIZE.sm,
        fontWeight: 'bold',
        marginRight: 8,
    },
    deleteButton: {
        paddingHorizontal: 10,
        paddingVertical: 4, // Slim button
        borderRadius: BORDER_RADIUS.sm,
        borderWidth: 1,
        borderColor: 'rgba(239, 68, 68, 0.2)',
    },
    deleteButtonText: {
        fontSize: 10,
        fontWeight: 'bold',
    },
});
