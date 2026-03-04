import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, Alert, ScrollView, TouchableOpacity } from 'react-native';
import { bidService } from '../../services/bid/bidService';
import { diamondService } from '../../services/diamond/diamondService';
import { Diamond } from '../../types';
import { ScreenWrapper } from '../../components/ScreenWrapper';
import { ScaleButton } from '../../components/animated/ScaleButton';
import { useTheme } from '../../context/ThemeContext';
import { SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS, SHADOWS } from '../../theme/styles';
import { Ionicons } from '@expo/vector-icons';

const CreateAuctionScreen = ({ navigation }: any) => {
    const { theme } = useTheme();
    const [diamonds, setDiamonds] = useState<Diamond[]>([]);
    const [selectedDiamond, setSelectedDiamond] = useState<Diamond | null>(null);
    const [basePrice, setBasePrice] = useState('');
    const [durationHours, setDurationHours] = useState('24'); // Default 24 hours
    const [loading, setLoading] = useState(false);
    const [fetchingDiamonds, setFetchingDiamonds] = useState(true);

    useEffect(() => {
        const fetchDiamonds = async () => {
            try {
                const data = await diamondService.getDiamonds(1, 100); // Fetch mostly all
                setDiamonds(data.diamonds);
            } catch (error) {
                console.error(error);
                Alert.alert('Error', 'Failed to fetch diamonds');
            } finally {
                setFetchingDiamonds(false);
            }
        };
        fetchDiamonds();
    }, []);

    const handleSubmit = async (status: 'active' | 'draft' = 'active') => {
        if (!selectedDiamond || !basePrice) {
            Alert.alert('Error', 'Please select a diamond and set a base price');
            return;
        }

        setLoading(true);
        try {
            const startTime = new Date();
            const endTime = new Date(startTime.getTime() + parseInt(durationHours) * 60 * 60 * 1000);

            await bidService.createAuction({
                diamond_id: selectedDiamond.id,
                base_bid_price: parseFloat(basePrice),
                start_time: startTime.toISOString(),
                end_time: endTime.toISOString(),
                status,
            });

            Alert.alert('Success', `Auction ${status === 'active' ? 'started' : 'saved as draft'} successfully!`);
            navigation.goBack();
        } catch (error: any) {
            console.error(error);
            const message = error.response?.data?.message || 'Failed to create auction';
            Alert.alert('Error', message);
        } finally {
            setLoading(false);
        }
    };

    const handleSelectDiamond = (diamond: Diamond) => {
        setSelectedDiamond(diamond);
        const price = diamond.startingPrice || diamond.base_price || 0;
        setBasePrice(price.toString());
    };

    return (
        <ScreenWrapper>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={[styles.heading, { color: theme.text }]}>Start New Auction</Text>

                <View style={[styles.form, { backgroundColor: theme.surface }]}>
                    
                    {/* Diamond Selection Area */}
                    <Text style={[styles.label, { color: theme.textSecondary }]}>Select Diamond</Text>
                    <View style={styles.diamondList}>
                         <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                            {diamonds.map((diamond) => (
                                <TouchableOpacity 
                                    key={diamond.id} 
                                    onPress={() => handleSelectDiamond(diamond)}
                                    style={[
                                        styles.diamondCard, 
                                        { 
                                            backgroundColor: selectedDiamond?.id === diamond.id ? theme.primary + '20' : theme.background,
                                            borderColor: selectedDiamond?.id === diamond.id ? theme.primary : theme.border 
                                        }
                                    ]}
                                >
                                    <View style={styles.diamondIcon}>
                                         <Ionicons name="diamond-outline" size={24} color={theme.text} />
                                    </View>
                                    <Text style={[styles.diamondName, { color: theme.text }]} numberOfLines={1}>{diamond.name}</Text>
                                    <Text style={[styles.diamondPrice, { color: theme.textSecondary }]}>₹{diamond.startingPrice || diamond.base_price || 0}</Text>
                                </TouchableOpacity>
                            ))}
                         </ScrollView>
                    </View>

                    {selectedDiamond && (
                         <View style={styles.selectedInfo}>
                            <Text style={{color: theme.primary}}>Selected: {selectedDiamond.name}</Text>
                         </View>
                    )}

                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: theme.textSecondary }]}>Base Price (₹)</Text>
                        <TextInput
                            style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]}
                            placeholder="0.00"
                            placeholderTextColor={theme.textSecondary}
                            keyboardType="numeric"
                            value={basePrice}
                            onChangeText={setBasePrice}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: theme.textSecondary }]}>Duration (Hours)</Text>
                        <TextInput
                            style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]}
                            placeholder="24"
                            placeholderTextColor={theme.textSecondary}
                            keyboardType="numeric"
                            value={durationHours}
                            onChangeText={setDurationHours}
                        />
                    </View>

                    <View style={styles.buttonRow}>
                        <ScaleButton onPress={() => handleSubmit('draft')} disabled={loading} style={styles.actionButton}>
                            <View style={[styles.buttonContent, { backgroundColor: theme.surface, borderColor: theme.primary, borderWidth: 1 }]}>
                                <Text style={[styles.buttonText, { color: theme.primary }]}>Save as Draft</Text>
                            </View>
                        </ScaleButton>

                        <ScaleButton onPress={() => handleSubmit('active')} disabled={loading} style={styles.actionButton}>
                            <View style={[styles.buttonContent, { backgroundColor: theme.primary }]}>
                                <Text style={styles.buttonText}>{loading ? 'Processing...' : 'Start Auction'}</Text>
                            </View>
                        </ScaleButton>
                    </View>
                </View>
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    scrollContent: {
        padding: SPACING.lg,
    },
    heading: {
        fontSize: FONT_SIZE.xxl,
        fontWeight: FONT_WEIGHT.bold,
        marginBottom: SPACING.xl,
        textAlign: 'center',
    },
    form: {
        padding: SPACING.lg,
        borderRadius: BORDER_RADIUS.lg,
        ...SHADOWS.medium,
    },
    inputGroup: {
        marginBottom: SPACING.lg,
    },
    label: {
        fontSize: FONT_SIZE.sm,
        fontWeight: FONT_WEIGHT.bold,
        marginBottom: SPACING.xs,
    },
    input: {
        borderWidth: 1,
        borderRadius: BORDER_RADIUS.md,
        padding: SPACING.md,
        fontSize: FONT_SIZE.md,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: SPACING.md,
        gap: SPACING.sm,
    },
    actionButton: {
        flex: 1,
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
    diamondList: {
        marginBottom: SPACING.lg,
        height: 110,
    },
    diamondCard: {
        width: 100,
        height: 100,
        marginRight: SPACING.sm,
        padding: SPACING.sm,
        borderWidth: 2,
        borderRadius: BORDER_RADIUS.md,
        justifyContent: 'center',
        alignItems: 'center',
    },
    diamondIcon: {
        marginBottom: 4,
    },
    diamondName: {
        fontSize: FONT_SIZE.xs,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    diamondPrice: {
        fontSize: 10,
    },
    selectedInfo: {
        marginBottom: SPACING.md,
        alignItems: 'center',
    }
});

export default CreateAuctionScreen;
