import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text, View, Button } from 'react-native';
import { THEME } from '../../shared/theme/colors';
import { AuthCoordinator } from './AuthCoordinator';

// Placeholder Screens
const LoginScreen = () => (
    <View style={{ flex: 1, backgroundColor: THEME.colors.backgroundPrimary, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: THEME.colors.textPrimary, marginBottom: 20 }}>Login</Text>
        <Button title="Login as Barber" color={THEME.colors.primaryAction} onPress={() => AuthCoordinator.onLoginSuccess('barber')} />
        <View style={{ height: 10 }} />
        <Button title="Login as Client" color={THEME.colors.info} onPress={() => AuthCoordinator.onLoginSuccess('normal')} />
    </View>
);

const RegisterScreen = () => (
    <View style={{ flex: 1, backgroundColor: THEME.colors.backgroundPrimary, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: THEME.colors.textPrimary }}>Register</Text>
    </View>
);

const VerificationScreen = () => (
    <View style={{ flex: 1, backgroundColor: THEME.colors.backgroundPrimary, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: THEME.colors.primaryAction }}>Verification Pending...</Text>
    </View>
);

const Stack = createNativeStackNavigator();

export const AuthNavigator = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
            <Stack.Screen name="Verification" component={VerificationScreen} />
        </Stack.Navigator>
    );
};
