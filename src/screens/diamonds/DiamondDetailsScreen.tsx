import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { diamondService } from '../../services/diamond/diamondService';
import { bidService } from '../../services/bid/bidService';
import { Diamond } from '../../types';
import { ScreenWrapper } from '../../components/ScreenWrapper';
import { OptimizedImage } from '../../components/OptimizedImage';
import { StatusIcon } from '../../components/icons/StatusIcon';
import { ScaleButton } from '../../components/animated/ScaleButton';
import { FadeInView } from '../../components/animated/FadeInView';
import { FormWrapper } from '../../components/FormWrapper';
import { SkeletonLoader } from '../../components/skeletons/SkeletonLoader';
import { useAuth } from '../../context/AuthContext';
import { resultService } from '../../services/result/resultService';
import { useTheme } from '../../context/ThemeContext';
import { SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS, SHADOWS } from '../../theme/styles';

const DiamondDetailsScreen = ({ route, navigation }: any) => {
    const { diamondId } = route.params;
    const [diamond, setDiamond] = useState<Diamond | null>(null);
    const [loading, setLoading] = useState(true);
    const { theme } = useTheme();
    const { state } = useAuth();
    const isAdmin = state.user?.role === 'admin';

    useEffect(() => {
        const fetchDiamondDetails = async () => {
            try {
                const data = await diamondService.getDiamond(diamondId);
                setDiamond(data);
            } catch (error) {
                console.error(error);
                Alert.alert('Error', 'Failed to fetch diamond details');
                navigation.goBack();
            } finally {
                setLoading(false);
            }
        };

        fetchDiamondDetails();
    }, [diamondId]);

    const handlePlaceBid = async () => {
         // This would ideally open a modal or navigate to a bid form
         Alert.alert('Place Bid', `Bidding for ${diamond?.name}`);
    };

    const handleDeclareResult = async () => {
        if (!diamond) return;
        
        Alert.alert(
            'Declare Result',
            'Are you sure you want to end this auction and declare the winner?',
            [
                { text: 'Cancel', style: 'cancel' },
                { 
                    text: 'Confirm', 
                    onPress: async () => {
                        try {
                            await resultService.declareResult(diamond.id);
                            Alert.alert('Success', 'Result declared successfully');
                            navigation.goBack();
                        } catch (error) {
                            console.error(error);
                            Alert.alert('Error', 'Failed to declare result');
                        }
                    }
                }
            ]
        );
    };

    if (loading) {
        return (
            <ScreenWrapper>
                <View style={styles.loadingContainer}>
                    <SkeletonLoader width="100%" height={300} borderRadius={0} />
                    <View style={styles.content}>
                        <SkeletonLoader width="80%" height={32} style={styles.skeletonText} />
                        <SkeletonLoader width="40%" height={24} style={styles.skeletonText} />
                        <SkeletonLoader width="100%" height={100} style={styles.skeletonText} />
                    </View>
                </View>
            </ScreenWrapper>
        );
    }

    if (!diamond) return null;

    return (
        <ScreenWrapper edges={['left', 'right', 'bottom']}>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <OptimizedImage
                    source={diamond.images?.[0] || null}
                    style={styles.image}
                    contentFit="cover"
                />
                
                <View style={[styles.content, { backgroundColor: theme.surface }]}>
                    <View style={styles.header}>
                        <Text style={[styles.title, { color: theme.text }]}>{diamond.name}</Text>
                        <StatusIcon status={diamond.status} size={28} />
                    </View>

                    <Text style={[styles.price, { color: theme.primary }]}>
                        Current Bid: ₹{diamond.currentBid ? diamond.currentBid.toLocaleString() : 'No Bids'}
                    </Text>

                    <View style={[styles.section, { borderColor: theme.border }]}>
                        <Text style={[styles.sectionTitle, { color: theme.text }]}>Specifications</Text>
                        <View style={styles.row}>
                             <Text style={[styles.label, { color: theme.textSecondary }]}>Carat:</Text>
                             <Text style={[styles.value, { color: theme.text }]}>{diamond.carat}</Text>
                        </View>
                        <View style={styles.row}>
                             <Text style={[styles.label, { color: theme.textSecondary }]}>Cut:</Text>
                             <Text style={[styles.value, { color: theme.text }]}>{diamond.cut}</Text>
                        </View>
                        <View style={styles.row}>
                             <Text style={[styles.label, { color: theme.textSecondary }]}>Clarity:</Text>
                             <Text style={[styles.value, { color: theme.text }]}>{diamond.clarity}</Text>
                        </View>
                         <View style={styles.row}>
                             <Text style={[styles.label, { color: theme.textSecondary }]}>Color:</Text>
                             <Text style={[styles.value, { color: theme.text }]}>{diamond.color}</Text>
                        </View>
                    </View>

                    {!isAdmin && (
                        <ScaleButton onPress={handlePlaceBid} style={styles.bidButton}>
                            <View style={[styles.buttonContent, { backgroundColor: theme.primary }]}>
                                <Text style={styles.buttonText}>Place Bid</Text>
                            </View>
                        </ScaleButton>
                    )}

                    {isAdmin && (
                        <ScaleButton onPress={handleDeclareResult} style={styles.adminButton}>
                            <View style={[styles.buttonContent, { backgroundColor: theme.accent }]}>
                                <Text style={styles.buttonText}>Declare Result</Text>
                            </View>
                        </ScaleButton>
                    )}
                </View>
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    loadingContainer: {
        flex: 1,
    },
    skeletonText: {
        marginBottom: SPACING.md,
    },
    image: {
        width: '100%',
        height: 350,
    },
    content: {
        flex: 1,
        marginTop: -20,
        borderTopLeftRadius: BORDER_RADIUS.xl,
        borderTopRightRadius: BORDER_RADIUS.xl,
        padding: SPACING.lg,
        ...SHADOWS.large,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.xs,
    },
    title: {
        fontSize: FONT_SIZE.xxl,
        fontWeight: FONT_WEIGHT.bold,
    },
    price: {
        fontSize: FONT_SIZE.xl,
        fontWeight: FONT_WEIGHT.bold,
        marginBottom: SPACING.lg,
    },
    section: {
        borderTopWidth: 1,
        borderBottomWidth: 1,
        paddingVertical: SPACING.md,
        marginBottom: SPACING.lg,
    },
    sectionTitle: {
        fontSize: FONT_SIZE.lg,
        fontWeight: FONT_WEIGHT.bold,
        marginBottom: SPACING.md,
    },
    row: {
        flexDirection: 'row',
        marginBottom: SPACING.sm,
    },
    label: {
        width: 100,
        fontSize: FONT_SIZE.md,
    },
    value: {
        fontSize: FONT_SIZE.md,
        fontWeight: FONT_WEIGHT.medium,
    },
    bidButton: {
        marginTop: SPACING.md,
    },
    adminButton: {
        marginTop: SPACING.md,
    },
    buttonContent: {
        paddingVertical: 16,
        borderRadius: BORDER_RADIUS.lg,
        alignItems: 'center',
        ...SHADOWS.medium,
    },
    buttonText: {
        color: '#fff',
        fontSize: FONT_SIZE.lg,
        fontWeight: FONT_WEIGHT.bold,
    },
});

export default DiamondDetailsScreen;
