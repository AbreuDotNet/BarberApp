import { create } from 'zustand';
import { NavigationService } from './NavigationService';
import { User } from '../../core/entities/User';

interface AppState {
    user: User | null;
    isAuthenticated: boolean;
    setUser: (user: User | null) => void;
    initialize: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
    user: null,
    isAuthenticated: false,
    setUser: (user) => set({ user, isAuthenticated: !!user }),
    initialize: () => {
        // Logic to check session storage would go here
        const user = get().user;
        if (user) {
            if (user.userType === 'barber') {
                NavigationService.reset('BarberNavigator');
            } else {
                NavigationService.reset('ClientNavigator');
            }
        } else {
            NavigationService.reset('AuthNavigator');
        }
    },
}));


export const AppCoordinator = {
    start: () => {
        useAppStore.getState().initialize();
    }
};
