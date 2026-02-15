import React from 'react';
import { View, Text } from 'react-native';
import { THEME } from '../../../shared/theme/colors';

export const SearchScreen = () => (
    <View style={{ flex: 1, backgroundColor: THEME.colors.backgroundPrimary, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: THEME.colors.info }}>Search Barbers & Styles</Text>
    </View>
);
