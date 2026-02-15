import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BarberDashboardScreen } from '../../features/barber/screens/BarberDashboardScreen';
import { BarberFinanceScreen } from '../../features/finance/screens/BarberFinanceScreen';
import { BarberScheduleScreen } from '../../features/booking/screens/BarberScheduleScreen';

const Stack = createNativeStackNavigator();

export const BarberNavigator = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="BarberDashboard" component={BarberDashboardScreen} />
            <Stack.Screen name="BarberFinance" component={BarberFinanceScreen} />
            <Stack.Screen name="BarberSchedule" component={BarberScheduleScreen} />
        </Stack.Navigator>
    );
};
