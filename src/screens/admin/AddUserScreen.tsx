import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Alert, ScrollView, Switch } from 'react-native';
import { userService } from '../../services/user/userService'; // Need to implement createUser here
import { ScreenWrapper } from '../../components/ScreenWrapper';
import { ScaleButton } from '../../components/animated/ScaleButton';
import { useTheme } from '../../context/ThemeContext';
import { SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS, SHADOWS } from '../../theme/styles';

const AddUserScreen = ({ navigation }: any) => {
    const { theme } = useTheme();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isAdmin, setIsAdmin] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!name || !email || !password) {
            Alert.alert('Error', 'Name, Email, and Password are required');
            return;
        }

        setLoading(true);
        try {
            await userService.createUser({
                name,
                email,
                password,
                role: isAdmin ? 'admin' : 'user',
            });
            Alert.alert('Success', 'User created successfully!');
            navigation.goBack();
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to create user');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScreenWrapper>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={[styles.heading, { color: theme.text }]}>Add New User</Text>

                <View style={[styles.form, { backgroundColor: theme.surface }]}>
                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: theme.textSecondary }]}>Name</Text>
                        <TextInput
                            style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]}
                            placeholder="Full Name"
                            placeholderTextColor={theme.textSecondary}
                            value={name}
                            onChangeText={setName}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: theme.textSecondary }]}>Email</Text>
                        <TextInput
                            style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]}
                            placeholder="email@example.com"
                            placeholderTextColor={theme.textSecondary}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            value={email}
                            onChangeText={setEmail}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={[styles.label, { color: theme.textSecondary }]}>Password</Text>
                        <TextInput
                            style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]}
                            placeholder="Password"
                            placeholderTextColor={theme.textSecondary}
                            secureTextEntry
                            value={password}
                            onChangeText={setPassword}
                        />
                    </View>

                    <View style={[styles.row, styles.inputGroup]}>
                         <Text style={[styles.label, { color: theme.textSecondary, marginBottom: 0 }]}>Admin Role?</Text>
                         <Switch
                            value={isAdmin}
                            onValueChange={setIsAdmin}
                            trackColor={{ false: '#767577', true: theme.primary }}
                            thumbColor={isAdmin ? '#fff' : '#f4f3f4'}
                        />
                    </View>

                    <ScaleButton onPress={handleSubmit} disabled={loading} style={styles.submitButton}>
                        <View style={[styles.buttonContent, { backgroundColor: theme.primary }]}>
                            <Text style={styles.buttonText}>{loading ? 'Creating...' : 'Create User'}</Text>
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
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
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

export default AddUserScreen;
