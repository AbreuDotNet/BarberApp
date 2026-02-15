import React from 'react';
import { View, Text } from 'react-native';
import { THEME } from '../../../shared/theme/colors';

export const BarberFinanceScreen = () => (
    <View style={{ flex: 1, backgroundColor: THEME.colors.backgroundPrimary, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: THEME.colors.success }}>Finance & Earnings (Restricted)</Text>
    </View>
);
