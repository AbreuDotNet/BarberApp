import React from 'react';
import { View, Text } from 'react-native';
import { THEME } from '../../../shared/theme/colors';

export const BarberScheduleScreen = () => (
    <View style={{ flex: 1, backgroundColor: THEME.colors.backgroundPrimary, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: THEME.colors.textSecondary }}>Schedule Management - Manage Slots</Text>
    </View>
);
