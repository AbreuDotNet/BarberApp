import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FeedScreen } from '../../features/social/screens/FeedScreen';
import { BookingScreen } from '../../features/booking/screens/BookingScreen';
import { SearchScreen } from '../../features/client/screens/SearchScreen';

const Stack = createNativeStackNavigator();

export const ClientNavigator = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="ClientFeed" component={FeedScreen} />
            <Stack.Screen name="ClientBooking" component={BookingScreen} />
            <Stack.Screen name="ClientSearch" component={SearchScreen} />
        </Stack.Navigator>
    );
};
