import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { resultService } from '../../services/result/resultService';
import { ScreenWrapper } from '../../components/ScreenWrapper';
import { GradientCard } from '../../components/GradientCard';
import { OptimizedImage } from '../../components/OptimizedImage';
import { useTheme } from '../../context/ThemeContext';
import { SPACING, FONT_SIZE, FONT_WEIGHT } from '../../theme/styles';

const ResultDetailsScreen = () => {
    const route = useRoute<any>();
    const { result } = route.params; // Pass the whole result object
    const [bids, setBids] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const { theme } = useTheme();

    useEffect(() => {
        const fetchBids = async () => {
            try {
                if (result?.bidId) {
                    const data = await resultService.getBidsForResult(result.bidId);
                    setBids(data);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchBids();
    }, [result]);

    const renderBidItem = ({ item, index }: { item: any, index: number }) => (
        <View style={[styles.bidItem, { borderBottomColor: theme.border }]}>
            <View style={styles.rankBadge}>
                <Text style={styles.rankText}>#{index + 1}</Text>
            </View>
            <View style={styles.bidInfo}>
                <Text style={[styles.bidderName, { color: theme.text }]}>
                    {item.user_name || item.username || 'Unknown User'}
                </Text>
                <Text style={[styles.bidDate, { color: theme.textSecondary }]}>
                    {new Date(item.updated_at || item.timestamp || Date.now()).toLocaleString()}
                </Text>
            </View>
            <Text style={[styles.bidAmount, { color: theme.primary }]}>
                ₹{(parseInt(item.bid_amount || item.amount || '0') || 0).toLocaleString()}
            </Text>
        </View>
    );

    return (
        <ScreenWrapper>
            <View style={styles.container}>
                {/* Header / Diamond Info */}
                <GradientCard style={styles.headerCard}>
                    <Text style={[styles.diamondName, { color: theme.text }]}>
                        {result.diamond?.name} Details
                    </Text>
                    <View style={styles.winnerSection}>
                         <Text style={[styles.label, { color: theme.textSecondary }]}>Winner:</Text>
                         <Text style={[styles.winnerName, { color: theme.success }]}>
                            {result.winner?.username}
                         </Text>
                    </View>
                </GradientCard>

                <Text style={[styles.sectionTitle, { color: theme.text }]}>Bid History</Text>

                {loading ? (
                    <ActivityIndicator size="large" color={theme.primary} style={{ marginTop: 20 }} />
                ) : (
                    <FlatList
                        data={bids}
                        renderItem={renderBidItem}
                        keyExtractor={(item) => item.id.toString()}
                        contentContainerStyle={styles.list}
                        ListEmptyComponent={
                            <Text style={[styles.empty, { color: theme.textSecondary }]}>
                                No detailed bid history available.
                            </Text>
                        }
                    />
                )}
            </View>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: SPACING.md,
    },
    headerCard: {
        padding: SPACING.md,
        borderRadius: 12,
        marginBottom: SPACING.lg,
    },
    diamondName: {
        fontSize: FONT_SIZE.lg,
        fontWeight: FONT_WEIGHT.bold,
        marginBottom: SPACING.sm,
    },
    winnerSection: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    label: {
        fontSize: FONT_SIZE.md,
        marginRight: 8,
    },
    winnerName: {
        fontSize: FONT_SIZE.md,
        fontWeight: FONT_WEIGHT.bold,
    },
    sectionTitle: {
        fontSize: FONT_SIZE.lg,
        fontWeight: FONT_WEIGHT.bold,
        marginBottom: SPACING.sm,
    },
    list: {
        paddingBottom: SPACING.xl,
    },
    bidItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: SPACING.md,
        borderBottomWidth: 1,
    },
    rankBadge: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: '#f0f0f0',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SPACING.md,
    },
    rankText: {
        fontSize: FONT_SIZE.sm,
        fontWeight: 'bold',
        color: '#666',
    },
    bidInfo: {
        flex: 1,
    },
    bidderName: {
        fontSize: FONT_SIZE.md,
        fontWeight: FONT_WEIGHT.bold,
    },
    bidDate: {
        fontSize: FONT_SIZE.sm,
    },
    bidAmount: {
        fontSize: FONT_SIZE.md,
        fontWeight: FONT_WEIGHT.bold,
    },
    empty: {
        textAlign: 'center',
        marginTop: 20,
        fontSize: FONT_SIZE.md,
    },
});

export default ResultDetailsScreen;
