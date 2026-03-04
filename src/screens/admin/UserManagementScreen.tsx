import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native';
import { userService } from '../../services/user/userService';
import { User } from '../../types';
import { ScreenWrapper } from '../../components/ScreenWrapper';
import { FadeInView } from '../../components/animated/FadeInView';
import { Avatar } from '../../components/Avatar';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS, SHADOWS } from '../../theme/styles';

const UserManagementScreen = ({ navigation }: any) => {
    const { theme } = useTheme();
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchUsers = async () => {
        try {
            const data = await userService.getAllUsers();
            setUsers(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        fetchUsers();
    };

    const handleAddUser = () => {
        navigation.navigate('AddUser');
    };

    const renderItem = ({ item }: { item: User }) => (
        <FadeInView>
            <View style={[styles.card, { backgroundColor: theme.surface }]}>
                <View style={styles.userInfo}>
                    <Avatar 
                        name={item.username || item.name || 'User'} 
                        source={item.profileImage} 
                        size={50} 
                    />
                    <View style={styles.textContainer}>
                        <Text style={[styles.name, { color: theme.text }]}>
                            {item.username || item.name || 'Unknown'}
                        </Text>
                        <Text style={[styles.email, { color: theme.textSecondary }]}>{item.email}</Text>
                        <Text style={[styles.role, { color: item.role === 'admin' ? theme.primary : theme.textSecondary }]}>
                            {item.role.toUpperCase()}
                        </Text>
                    </View>
                </View>
            </View>
        </FadeInView>
    );

    return (
        <ScreenWrapper>
             <View style={styles.header}>
                <Text style={[styles.headerTitle, { color: theme.text }]}>User Management</Text>
                <TouchableOpacity onPress={handleAddUser} style={[styles.addButton, { backgroundColor: theme.primary }]}>
                     <Ionicons name="add" size={24} color="#fff" />
                </TouchableOpacity>
            </View>

            <FlatList
                data={users}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContainer}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.primary} />
                }
            />
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: SPACING.md,
    },
    headerTitle: {
        fontSize: FONT_SIZE.xl,
        fontWeight: FONT_WEIGHT.bold,
    },
    addButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.small,
    },
    listContainer: {
        padding: SPACING.md,
    },
    card: {
        flexDirection: 'row',
        padding: SPACING.md,
        borderRadius: BORDER_RADIUS.md,
        marginBottom: SPACING.md,
        alignItems: 'center',
        ...SHADOWS.small,
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    textContainer: {
        marginLeft: SPACING.md,
        flex: 1,
    },
    name: {
        fontSize: FONT_SIZE.md,
        fontWeight: FONT_WEIGHT.bold,
    },
    email: {
        fontSize: FONT_SIZE.sm,
    },
    role: {
        fontSize: FONT_SIZE.xs,
        fontWeight: 'bold',
        marginTop: 4,
    },
});

export default UserManagementScreen;
