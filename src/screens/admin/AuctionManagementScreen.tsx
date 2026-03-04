import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, RefreshControl, Alert } from 'react-native';
import { bidService } from '../../services/bid/bidService';
import { Bid } from '../../types';
import { ScreenWrapper } from '../../components/ScreenWrapper';
import { FadeInView } from '../../components/animated/FadeInView';
import { useTheme } from '../../context/ThemeContext';
import { SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS, SHADOWS } from '../../theme/styles';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

const AuctionManagementScreen = ({ navigation }: any) => {
    const { theme } = useTheme();
    const [auctions, setAuctions] = useState<Bid[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchAuctions = async () => {
        try {
            const data = await bidService.getAllAuctions();
            setAuctions(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchAuctions();
        }, [])
    );

    const onRefresh = () => {
        setRefreshing(true);
        fetchAuctions();
    };

    const handleCreateAuction = () => {
        navigation.navigate('CreateAuction');
    };

    const handleCloseAuction = (bidId: string) => {
        Alert.alert(
            'Close Auction',
            'Are you sure you want to close this auction?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Close',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await bidService.closeAuction(bidId);
                            fetchAuctions(); // Refresh list
                        } catch (error) {
                            console.error(error);
                            Alert.alert('Error', 'Failed to close auction');
                        }
                    }
                }
            ]
        );
    };

    const handleActivateAuction = (bidId: string) => {
        Alert.alert(
            'Activate Auction',
            'Are you sure you want to activate this auction?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Activate',
                    onPress: async () => {
                        try {
                            await bidService.activateAuction(bidId);
                            fetchAuctions(); // Refresh list
                        } catch (error) {
                            console.error(error);
                            Alert.alert('Error', 'Failed to activate auction');
                        }
                    }
                }
            ]
        );
    };

    const renderItem = ({ item }: { item: Bid }) => (
        <FadeInView>
            <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                 <View style={styles.cardHeader}>
                    <Text style={[styles.diamondName, { color: theme.text }]}>
                        { (item as any).diamond_name || 'Diamond #' + item.diamondId}
                    </Text>
                     <View style={[styles.statusBadge, { 
                         backgroundColor: item.status === 'active' ? theme.success + '20' : theme.textSecondary + '20' 
                     }]}>
                        <Text style={[styles.statusText, { 
                            color: item.status === 'active' ? theme.success : theme.textSecondary 
                        }]}>
                            {item.status.toUpperCase()}
                        </Text>
                     </View>
                 </View>

                 <View style={styles.cardBody}>
                    <View style={styles.infoRow}>
                        <Text style={[styles.label, { color: theme.textSecondary }]}>Base Price:</Text>
                        <Text style={[styles.value, { color: theme.primary }]}>₹{item.amount || (item as any).base_bid_price}</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <Text style={[styles.label, { color: theme.textSecondary }]}>End Time:</Text>
                        <Text style={[styles.value, { color: theme.text }]}>
                            { (item as any).end_time ? new Date((item as any).end_time).toLocaleDateString() : 'N/A'}
                        </Text>
                    </View>

                    {item.status === 'active' && (
                        <TouchableOpacity 
                            style={[styles.closeButton, { backgroundColor: theme.error + '20' }]}
                            onPress={() => handleCloseAuction(item.id)}
                        >
                            <Text style={[styles.closeButtonText, { color: theme.error }]}>Close Auction</Text>
                        </TouchableOpacity>
                    )}

                    {(item.status === 'draft' || item.status === 'pending') && (
                        <TouchableOpacity 
                            style={[styles.closeButton, { backgroundColor: theme.success + '20' }]}
                            onPress={() => handleActivateAuction(item.id)}
                        >
                            <Text style={[styles.closeButtonText, { color: theme.success }]}>Activate Auction</Text>
                        </TouchableOpacity>
                    )}

                    {item.status === 'closed' && (item as any).winningAmount && (
                        <View style={[styles.resultContainer, { backgroundColor: theme.surface }]}>
                            <View style={styles.infoRow}>
                                <Text style={[styles.label, { color: theme.textSecondary }]}>Winner:</Text>
                                <Text style={[styles.value, { color: theme.text }]}>{(item as any).winnerName || 'Unknown'}</Text>
                            </View>
                            <View style={styles.infoRow}>
                                <Text style={[styles.label, { color: theme.textSecondary }]}>Sold For:</Text>
                                <Text style={[styles.value, { color: theme.success }]}>₹{(item as any).winningAmount}</Text>
                            </View>
                        </View>
                    )}

                    {item.status === 'closed' && !(item as any).winningAmount && (
                        <View style={[styles.resultContainer, { backgroundColor: theme.surface }]}>
                            <Text style={[styles.label, { color: theme.textSecondary, fontStyle: 'italic' }]}>
                                No Bids Placed
                            </Text>
                        </View>
                    )}
                 </View>
            </View>
        </FadeInView>
    );

    return (
        <ScreenWrapper>
             <View style={styles.header}>
                <Text style={[styles.headerTitle, { color: theme.text }]}>Auctions</Text>
            </View>

            <FlatList
                data={auctions}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContainer}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.primary} />
                }
                ListEmptyComponent={
                    <View style={styles.center}>
                        <Text style={{color: theme.textSecondary}}>No auctions found.</Text>
                    </View>
                }
            />

             <TouchableOpacity 
                style={[styles.fab, { backgroundColor: theme.primary }]}
                onPress={handleCreateAuction}
            >
                <Ionicons name="add" size={24} color="#fff" />
            </TouchableOpacity>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    header: {
        padding: SPACING.md,
        paddingBottom: SPACING.sm,
    },
    headerTitle: {
        fontSize: FONT_SIZE.xl,
        fontWeight: FONT_WEIGHT.bold,
    },
    listContainer: {
        padding: SPACING.md,
    },
    card: {
        borderRadius: BORDER_RADIUS.md,
        borderWidth: 1,
        marginBottom: SPACING.md,
        padding: SPACING.md,
        ...SHADOWS.small,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.sm,
    },
    diamondName: {
        fontSize: FONT_SIZE.lg,
        fontWeight: FONT_WEIGHT.bold,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statusText: {
        fontSize: 10,
        fontWeight: 'bold',
    },
    cardBody: {
        gap: 4,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    label: {
        fontSize: FONT_SIZE.sm,
    },
    value: {
        fontSize: FONT_SIZE.sm,
        fontWeight: 'bold',
    },
    center: {
        padding: 40,
        alignItems: 'center',
    },
    fab: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    closeButton: {
        marginTop: SPACING.sm,
        padding: SPACING.sm,
        borderRadius: BORDER_RADIUS.sm,
        alignItems: 'center',
    },
    closeButtonText: {
        fontSize: FONT_SIZE.sm,
        fontWeight: 'bold',
    },
    resultContainer: {
        marginTop: SPACING.sm,
        padding: SPACING.sm,
        borderRadius: BORDER_RADIUS.sm,
        gap: 4,
    },
});

export default AuctionManagementScreen;
