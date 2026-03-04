import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl, Platform } from 'react-native';
import { bidService } from '../../services/bid/bidService';
import { Bid } from '../../types';
import { ScreenWrapper } from '../../components/ScreenWrapper';
import { GradientCard } from '../../components/GradientCard';
import { FadeInView } from '../../components/animated/FadeInView';
import { StatusIcon } from '../../components/icons/StatusIcon';
import { CardSkeleton } from '../../components/skeletons/CardSkeleton';
import { useTheme } from '../../context/ThemeContext';
import { SPACING, FONT_SIZE, FONT_WEIGHT } from '../../theme/styles';

const BidListScreen = () => {
    const [bids, setBids] = useState<Bid[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const { theme } = useTheme();

    const fetchBids = async () => {
        try {
            const data = await bidService.getMyBids(); // Correct method for this screen
            setBids(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchBids();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        fetchBids();
    };

    const renderSkeleton = () => (
        <View>
            {[1, 2, 3].map((key) => (
                <CardSkeleton key={key} />
            ))}
        </View>
    );

    const renderItem = ({ item }: { item: Bid }) => (
        <FadeInView>
            <GradientCard style={styles.card} variant="surface">
                <View style={styles.row}>
                    <Text style={[styles.title, { color: theme.text }]}>
                        {item.diamond?.name || `Diamond #${item.diamondId}`}
                    </Text>
                     <StatusIcon status={item.status} size={20} />
                </View>

                <View style={styles.row}>
                    <Text style={[styles.value, { color: theme.primary, fontSize: FONT_SIZE.lg }]}>
                        ₹{(item.amount || 0).toLocaleString()}
                    </Text>
                    <Text style={[styles.date, { color: theme.textSecondary }]}>
                        {new Date(item.timestamp).toLocaleDateString()}
                    </Text>
                </View>

                {item.winningAmount !== undefined && (
                    <View style={[
                        styles.resultBanner, 
                        { backgroundColor: item.isWinner ? theme.success + '15' : theme.error + '15' }
                    ]}>
                        <Text style={[
                            styles.resultText, 
                            { color: item.isWinner ? theme.success : theme.error }
                        ]}>
                            {item.isWinner ? 'WON' : 'LOST'} • Sold for ₹{(item.winningAmount || 0).toLocaleString()}
                        </Text>
                    </View>
                )}
            </GradientCard>
        </FadeInView>
    );

    return (
        <ScreenWrapper>
             {loading ? (
                <View style={styles.listContainer}>
                    {renderSkeleton()}
                </View>
            ) : (
                <FlatList
                    data={bids}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContainer}
                    refreshControl={
                        <RefreshControl 
                            refreshing={refreshing} 
                            onRefresh={onRefresh}
                            tintColor={theme.primary}
                        />
                    }
                    ListEmptyComponent={
                        <View style={styles.center}>
                            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
                                You haven't placed any bids yet.
                            </Text>
                        </View>
                    }
                />
            )}
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    listContainer: {
        padding: SPACING.md,
    },
    card: {
        marginBottom: SPACING.md,
        padding: SPACING.md,
        borderRadius: 12,
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
            },
            android: {
                elevation: 3,
            },
        }),
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 4,
    },
    title: {
        fontSize: FONT_SIZE.md,
        fontWeight: 'bold',
    },
    value: {
        fontWeight: 'bold',
    },
    date: {
        fontSize: FONT_SIZE.sm,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 50,
    },
    emptyText: {
        fontSize: FONT_SIZE.md,
    },
    resultBanner: {
        marginTop: SPACING.sm,
        padding: SPACING.sm,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    resultText: {
        fontWeight: 'bold',
        fontSize: FONT_SIZE.sm,
    },
});

export default BidListScreen;
