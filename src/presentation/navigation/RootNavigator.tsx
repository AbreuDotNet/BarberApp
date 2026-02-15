import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationService } from './NavigationService';
import { BarberNavigator } from './BarberNavigator';
import { ClientNavigator } from './ClientNavigator';
import { AuthNavigator } from './AuthNavigator';
import { THEME } from '../../shared/theme/colors';

const Stack = createNativeStackNavigator();

// Deep Linking Configuration
const linking = {
    prefixes: ['barberapp://', 'https://barberapp.com'],
    config: {
        screens: {
            BarberNavigator: {
                screens: {
                    BarberDashboard: 'barber/dashboard',
                    BarberSchedule: 'barber/schedule/:appointmentId', // AI Reminder Link
                },
            },
            ClientNavigator: {
                screens: {
                    ClientBooking: 'client/book/:barberId',
                },
            },
        },
    },
};

export const RootNavigator = () => {
    return (
        <NavigationContainer ref={NavigationService.ref} linking={linking} theme={{
            dark: true,
            colors: {
                primary: THEME.colors.primaryAction,
                background: THEME.colors.backgroundPrimary,
                card: THEME.colors.backgroundSecondary,
                text: THEME.colors.textPrimary,
                border: THEME.colors.textSecondary,
                notification: THEME.colors.info,
            }
        }}>
            <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="AuthNavigator">
                <Stack.Screen name="AuthNavigator" component={AuthNavigator} />
                <Stack.Screen name="BarberNavigator" component={BarberNavigator} />
                <Stack.Screen name="ClientNavigator" component={ClientNavigator} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};
