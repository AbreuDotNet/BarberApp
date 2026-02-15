import { User, UserType } from '../../core/entities/User';

export interface SessionRepository {
    login(email: string, rolePreference?: UserType): Promise<User>;
    logout(): Promise<void>;
    getCurrentUser(): Promise<User | null>;
    isAuthenticated(): Promise<boolean>;
}
