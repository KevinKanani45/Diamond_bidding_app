import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Alert, ScrollView } from 'react-native';
import { diamondService } from '../../services/diamond/diamondService';
import { ScreenWrapper } from '../../components/ScreenWrapper';
import { ScaleButton } from '../../components/animated/ScaleButton';
import { useTheme } from '../../context/ThemeContext';
import { SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS, SHADOWS } from '../../theme/styles';

const AddDiamondScreen = ({ navigation }: any) => {
    const { theme } = useTheme();
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [startingPrice, setStartingPrice] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!name || !startingPrice) {
            Alert.alert('Error', 'Name and Starting Price are required');
            return;
        }

        setLoading(true);
        try {
            await diamondService.createDiamond({
                name,
                description,
                startingPrice: parseFloat(startingPrice),
                imageUrl: imageUrl || undefined,
                // Defaulting to active and setting an auction end time if needed
                status: 'active', 
                auctionEndTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours from now
            });
            Alert.alert('Success', 'Diamond added successfully!');
            navigation.goBack();
        } catch (error: any) {
            console.error(error);
            const message = error.response?.data?.message || 'Failed to add diamond';
            Alert.alert('Error', message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScreenWrapper>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={[styles.heading, { color: theme.text }]}>Add New Diamond</Text>

                <View style={[styles.form, { backgroundColor: theme.surface }]}>
                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: theme.textSecondary }]}>Name</Text>
                        <TextInput
                            style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]}
                            placeholder="Diamond Name"
                            placeholderTextColor={theme.textSecondary}
                            value={name}
                            onChangeText={setName}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: theme.textSecondary }]}>Description</Text>
                        <TextInput
                            style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background, height: 100 }]}
                            placeholder="Description"
                            placeholderTextColor={theme.textSecondary}
                            multiline
                            textAlignVertical="top"
                            value={description}
                            onChangeText={setDescription}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: theme.textSecondary }]}>Starting Price (₹)</Text>
                        <TextInput
                            style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]}
                            placeholder="0.00"
                            placeholderTextColor={theme.textSecondary}
                            keyboardType="numeric"
                            value={startingPrice}
                            onChangeText={setStartingPrice}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: theme.textSecondary }]}>Image URL</Text>
                        <TextInput
                            style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]}
                            placeholder="https://example.com/image.jpg"
                            placeholderTextColor={theme.textSecondary}
                            value={imageUrl}
                            onChangeText={setImageUrl}
                            autoCapitalize="none"
                        />
                    </View>

                    <ScaleButton onPress={handleSubmit} disabled={loading} style={styles.submitButton}>
                        <View style={[styles.buttonContent, { backgroundColor: theme.primary }]}>
                            <Text style={styles.buttonText}>{loading ? 'Adding...' : 'Add Diamond'}</Text>
                        </View>
                    </ScaleButton>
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
    submitButton: {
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

export default AddDiamondScreen;
