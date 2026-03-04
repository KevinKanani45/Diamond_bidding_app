import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import LoginScreen from '../screens/auth/LoginScreen';
import TabNavigator from './TabNavigator';
import DiamondDetailsScreen from '../screens/diamonds/DiamondDetailsScreen';
import AddDiamondScreen from '../screens/admin/AddDiamondScreen';
import AddUserScreen from '../screens/admin/AddUserScreen';
import CreateAuctionScreen from '../screens/admin/CreateAuctionScreen';
import ResultDetailsScreen from '../screens/results/ResultDetailsScreen';
import { ActivityIndicator, View } from 'react-native';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
    const { state } = useAuth();

    if (state.loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {state.isAuthenticated ? (
                    <>
                        <Stack.Screen name="Main" component={TabNavigator} />
                        <Stack.Screen name="DiamondDetails" component={DiamondDetailsScreen} />
                        <Stack.Screen name="AddDiamond" component={AddDiamondScreen} />
                        <Stack.Screen name="AddUser" component={AddUserScreen} />
                        <Stack.Screen name="CreateAuction" component={CreateAuctionScreen} />
                        <Stack.Screen name="ResultDetails" component={ResultDetailsScreen} />
                    </>
                ) : (
                    <Stack.Screen name="Login" component={LoginScreen} />
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
