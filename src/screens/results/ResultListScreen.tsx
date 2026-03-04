import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl, TouchableOpacity } from 'react-native';
import { resultService } from '../../services/result/resultService';
import { ScreenWrapper } from '../../components/ScreenWrapper';
import { GradientCard } from '../../components/GradientCard';
import { FadeInView } from '../../components/animated/FadeInView';
import { OptimizedImage } from '../../components/OptimizedImage';
import { StatusIcon } from '../../components/icons/StatusIcon';
import { CardSkeleton } from '../../components/skeletons/CardSkeleton';
import { useTheme } from '../../context/ThemeContext';
import { SPACING, FONT_SIZE, FONT_WEIGHT } from '../../theme/styles';

import { useAuth } from '../../context/AuthContext';

const ResultListScreen = ({ navigation }: any) => {
    const { state } = useAuth();
    const { user } = state;
    const [results, setResults] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const { theme } = useTheme();

    const fetchResults = async () => {
        try {
            const data = await resultService.getResults();
            setResults(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchResults();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        fetchResults();
    };

    const renderSkeleton = () => (
        <View>
            {[1, 2, 3].map((key) => (
                <CardSkeleton key={key} />
            ))}
        </View>
    );

    const renderItem = ({ item }: { item: any }) => (
        <FadeInView>
            <TouchableOpacity 
                activeOpacity={user?.role === 'admin' ? 0.7 : 1}
                onPress={() => {
                    if (user?.role === 'admin') {
                        navigation.navigate('ResultDetails', { result: item });
                    }
                }}
            >
                <GradientCard style={styles.card} variant="surface">
                    <View style={styles.header}>
                        <Text style={[styles.title, { color: theme.text }]}>
                            {item.diamond?.name || `Diamond #${item.diamondId}`}
                        </Text>
                        {/* Win/Loss Badge */}
                         <View style={[
                             styles.badge, 
                             { backgroundColor: item.winnerId === user?.id ? theme.success : theme.error }
                         ]}>
                            <Text style={styles.badgeText}>
                                {item.winnerId === user?.id ? 'WIN' : 'LOSS'}
                            </Text>
                         </View>
                    </View>

                    {item.diamond?.images?.[0] && (
                         <OptimizedImage
                            source={item.diamond.images[0]}
                            style={styles.image}
                            contentFit="cover"
                        />
                    )}

                    <View style={styles.content}>
                        <View style={styles.row}>
                            <Text style={[styles.label, { color: theme.textSecondary }]}>Winning Bid:</Text>
                            <Text style={[styles.value, { color: theme.success, fontSize: FONT_SIZE.md }]}>
                                ₹{(item.winningBid || 0).toLocaleString()}
                            </Text>
                        </View>
                        
                        <View style={styles.row}>
                            <Text style={[styles.label, { color: theme.textSecondary }]}>Winner:</Text>
                            <Text style={[styles.value, { color: theme.text }]}>
                                {item.winner?.username || 'Unknown'}
                            </Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={[styles.label, { color: theme.textSecondary }]}>Date:</Text>
                            <Text style={[styles.value, { color: theme.text }]}>
                                {new Date(item.endTime).toLocaleDateString()}
                            </Text>
                        </View>
                        
                        {user?.role === 'admin' && (
                            <Text style={{ color: theme.primary, fontSize: FONT_SIZE.xs, marginTop: 8, textAlign: 'right' }}>
                                Tap to view full history &rarr;
                            </Text>
                        )}
                    </View>
                </GradientCard>
            </TouchableOpacity>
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
                    data={results}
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
                                No auction results yet.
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
        padding: 0,
        overflow: 'hidden',
    },
    header: {
        padding: SPACING.md,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0,0,0,0.05)',
    },
    image: {
        width: '100%',
        height: 150,
    },
    content: {
        padding: SPACING.md,
    },
    title: {
        fontSize: FONT_SIZE.lg,
        fontWeight: FONT_WEIGHT.bold,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.sm,
    },
    label: {
        fontSize: FONT_SIZE.md,
    },
    value: {
        fontSize: FONT_SIZE.md,
        fontWeight: FONT_WEIGHT.bold,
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
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        marginLeft: 8,
    },
    badgeText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: 'bold',
    },
});

export default ResultListScreen;
