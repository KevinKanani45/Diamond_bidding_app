import React, { useContext } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import DiamondListScreen from '../screens/diamonds/DiamondListScreen';
import BidListScreen from '../screens/bids/BidListScreen';
import ResultListScreen from '../screens/results/ResultListScreen';
import ProfileScreen from '../screens/users/ProfileScreen';
import UserManagementScreen from '../screens/admin/UserManagementScreen';
import AuctionManagementScreen from '../screens/admin/AuctionManagementScreen';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
    const { state } = useAuth();
    const userRole = state.user?.role;

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;
                    let iconFamily;

                    if (route.name === 'Diamonds') {
                        iconName = 'diamond-stone';
                        iconFamily = 'MaterialCommunityIcons';
                    } else if (route.name === 'My Bids') {
                        iconName = 'gavel';
                        iconFamily = 'MaterialCommunityIcons';
                    } else if (route.name === 'Auctions') {
                         iconName = 'gavel';
                         iconFamily = 'MaterialCommunityIcons';
                    } else if (route.name === 'Results') {
                        iconName = 'trophy';
                        iconFamily = 'Ionicons';
                    } else if (route.name === 'Profile') {
                        iconName = 'person';
                        iconFamily = 'Ionicons';
                    } else if (route.name === 'User Management') {
                        iconName = 'people';
                        iconFamily = 'Ionicons';
                    }

                    // You can return any component that you like here!
                    // For now, returning simple Ionicons or generic icon based on logic
                    // In a real app, import IconConfig and render specific icons
                    
                    if (iconFamily === 'MaterialCommunityIcons') {
                        return <MaterialCommunityIcons name={iconName as any} size={size} color={color} />;
                    }
                    return <Ionicons name={iconName as any} size={size} color={color} />;
                },
                tabBarActiveTintColor: '#6366F1',
                tabBarInactiveTintColor: 'gray',
            })}
        >
            <Tab.Screen name="Diamonds" component={DiamondListScreen} />
            {userRole === 'admin' ? (
                 <Tab.Screen name="Auctions" component={AuctionManagementScreen} />
            ) : (
                 <Tab.Screen name="My Bids" component={BidListScreen} />
            )}
            <Tab.Screen name="Results" component={ResultListScreen} />
            {userRole === 'admin' && (
                <Tab.Screen name="User Management" component={UserManagementScreen} /> 
            )}
             <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
};

export default TabNavigator;
