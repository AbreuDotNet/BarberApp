import { NavigationService } from './NavigationService';
import { UserType } from '../../core/entities/User';

export const AuthCoordinator = {
    goToLogin: () => {
        NavigationService.navigate('Login');
    },
    goToRegister: () => {
        NavigationService.navigate('Register');
    },
    goToVerification: () => {
        NavigationService.navigate('Verification');
    },
    onLoginSuccess: (userType: UserType) => {
        if (userType === 'barber') {
            NavigationService.reset('BarberNavigator');
        } else {
            NavigationService.reset('ClientNavigator');
        }
    },
};
