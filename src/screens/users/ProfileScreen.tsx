import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, Switch } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { ScreenWrapper } from '../../components/ScreenWrapper';
import { GradientBackground } from '../../components/GradientBackground';
import { Avatar } from '../../components/Avatar';
import { ScaleButton } from '../../components/animated/ScaleButton';
import { FadeInView } from '../../components/animated/FadeInView';
import { useTheme } from '../../context/ThemeContext';
import { SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS, SHADOWS } from '../../theme/styles';

const ProfileScreen = () => {
    const { state, logout } = useAuth();
    const { user } = state;
    const { isDarkMode, toggleTheme, theme } = useTheme();

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to logout');
        }
    };

    if (!user) return null;

    return (
        <ScreenWrapper>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <GradientBackground 
                    variant="primary" 
                    style={styles.header}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                >
                    <FadeInView delay={100} duration={600} style={styles.profileInfo}>
                        <Avatar 
                            name={user.username} 
                            source={user.profileImage} 
                            size={80} 
                            style={styles.avatar}
                        />
                        <Text style={styles.username}>
                            {user.username || user.name || user.email?.split('@')[0] || 'User'}
                        </Text>
                        <Text style={styles.email}>{user.email}</Text>
                        <View style={styles.roleContainer}>
                            <Text style={styles.role}>{user.role.toUpperCase()}</Text>
                        </View>
                    </FadeInView>
                </GradientBackground>

                <View style={[styles.section, { backgroundColor: theme.surface }]}>
                    <Text style={[styles.sectionTitle, { color: theme.text }]}>Settings</Text>
                    
                    <View style={[styles.settingRow, { borderBottomColor: theme.border }]}>
                        <View style={styles.settingInfo}>
                            <Text style={[styles.settingLabel, { color: theme.text }]}>Dark Mode</Text>
                            <Text style={[styles.settingDescription, { color: theme.textSecondary }]}>
                                {isDarkMode ? 'On' : 'Off'}
                            </Text>
                        </View>
                        <Switch
                            value={isDarkMode}
                            onValueChange={toggleTheme}
                             trackColor={{ false: '#767577', true: theme.primary }}
                            thumbColor={isDarkMode ? '#fff' : '#f4f3f4'}
                        />
                    </View>
                </View>

                <View style={[styles.section, { backgroundColor: theme.surface }]}>
                    <ScaleButton onPress={handleLogout} style={styles.logoutButton}>
                        <View style={[styles.buttonContent, { backgroundColor: theme.error }]}>
                            <Text style={styles.buttonText}>Logout</Text>
                        </View>
                    </ScaleButton>
                </View>
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    scrollContent: {
        flexGrow: 1,
    },
    header: {
        paddingVertical: 40,
        paddingHorizontal: 20,
        alignItems: 'center',
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        marginBottom: 20,
        ...SHADOWS.medium,
    },
    profileInfo: {
        alignItems: 'center',
        width: '100%',
    },
    avatar: {
        marginBottom: 16,
        borderWidth: 4,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    username: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 4,
    },
    email: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.8)',
        marginBottom: 16,
    },
    roleContainer: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    role: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 12,
        letterSpacing: 1,
    },
    section: {
        marginHorizontal: 20,
        marginBottom: 20,
        borderRadius: BORDER_RADIUS.lg,
        padding: 20,
        ...SHADOWS.small,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    settingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
    },
    settingInfo: {
        flex: 1,
    },
    settingLabel: {
        fontSize: 16,
        fontWeight: '500',
        marginBottom: 4,
    },
    settingDescription: {
        fontSize: 12,
    },
    logoutButton: {
        marginTop: 10,
    },
    buttonContent: {
        paddingVertical: 14,
        borderRadius: BORDER_RADIUS.md,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default ProfileScreen;
