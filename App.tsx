import React, { useEffect } from 'react';
import { RootNavigator } from './src/presentation/navigation/RootNavigator';
import { AppCoordinator } from './src/presentation/navigation/AppCoordinator';

// Main App Component
const App = () => {
    useEffect(() => {
        AppCoordinator.start();
    }, []);

    return <RootNavigator />;
};

export default App;
