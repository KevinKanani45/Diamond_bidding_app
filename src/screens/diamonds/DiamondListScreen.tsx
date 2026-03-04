import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl, Alert } from 'react-native';
import { diamondService } from '../../services/diamond/diamondService';
import { bidService } from '../../services/bid/bidService';
import { Diamond } from '../../types';
import { ScreenWrapper } from '../../components/ScreenWrapper';
import { FadeInView } from '../../components/animated/FadeInView';
import { DiamondListItem } from '../../components/diamonds/DiamondListItem';
import { CardSkeleton } from '../../components/skeletons/CardSkeleton';
import { useTheme } from '../../context/ThemeContext';
import { SPACING, FONT_SIZE } from '../../theme/styles';
import { useAuth } from '../../context/AuthContext';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const DiamondListScreen = ({ navigation }: any) => {
    const [diamonds, setDiamonds] = useState<Diamond[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const { theme } = useTheme();
    const { state } = useAuth();
    const isAdmin = state.user?.role === 'admin';

    const handleAddDiamond = () => {
        navigation.navigate('AddDiamond');
    };

    const fetchDiamonds = async () => {
        try {
            const data = await diamondService.getDiamonds();
            
            if (isAdmin) {
                // Admin sees all diamonds
                setDiamonds(data.diamonds);
            } else {
                // Users see only active or pending (if we want them to see upcoming)
                // For now, let's show all to users too but rely on the status badge, 
                // OR sticking to previous logic:
                // The user said "backend has diamonds, mobile empty". 
                // If standard users should see them, we should probably show them.
                // But let's stick to fulfilling the "Admin" request specifically first.
                // "admin side logic admin are showing to current existing all diamonds"
                
                // Be safe: Show Active and Pending for users? Or just Active?
                // If I just created a diamond, it is 'pending'. 
                // If I want to bid on it, it must be 'active'.
                // So users probably only care about 'active'.
                
                const visibleDiamonds = data.diamonds.filter(d => d.status === 'active' || d.status === 'pending');
                setDiamonds(visibleDiamonds);
            }
            // setDiamonds(data.diamonds); // Original
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchDiamonds();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        fetchDiamonds();
    };

    const renderSkeleton = () => (
        <View>
            {[1, 2, 3].map((key) => (
                <CardSkeleton key={key} />
            ))}
        </View>
    );

    const handlePlaceBid = async (bidId: string, amount: number) => {
        try {
            await bidService.placeBid(bidId, amount);
            // Optional: Refresh list or show success message
             Alert.alert('Success', 'Bid placed successfully!');
             fetchDiamonds();
        } catch (error) {
            console.error('Bid Error:', error);
             Alert.alert('Error', 'Failed to place bid');
        }
    };

    const handleDeleteDiamond = async (diamondId: string) => {
        Alert.alert(
            'Delete Diamond',
            'Are you sure you want to delete this diamond?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await diamondService.deleteDiamond(diamondId);
                            fetchDiamonds(); // Refresh list
                        } catch (error) {
                            console.error(error);
                            Alert.alert('Error', 'Failed to delete diamond');
                        }
                    }
                }
            ]
        );
    };

    const renderItem = ({ item }: { item: Diamond }) => (
        <FadeInView>
             <DiamondListItem 
                item={item} 
                onPlaceBid={handlePlaceBid} 
                onDelete={handleDeleteDiamond}
            />
        </FadeInView>
    );

    return (
        <ScreenWrapper>
            {loading ? (
                <View style={styles.listContainer}>
                    {renderSkeleton()}
                </View>
            ) : (
                <>
                    <FlatList
                        data={diamonds}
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
                                    No diamonds available.
                                </Text>
                            </View>
                        }
                    />
                    {isAdmin && (
                        <TouchableOpacity 
                            style={[styles.fab, { backgroundColor: theme.primary }]}
                            onPress={handleAddDiamond}
                        >
                            <Ionicons name="add" size={24} color="#fff" />
                        </TouchableOpacity>
                    )}
                </>
            )}
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    listContainer: {
        padding: SPACING.md,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: 300,
    },
    emptyText: {
        fontSize: FONT_SIZE.md,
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
});

export default DiamondListScreen;
