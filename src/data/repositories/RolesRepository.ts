import { User, UserType } from '../../core/entities/User';

export interface RolesRepository {
    switchRole(userId: string, targetType: UserType): Promise<User>;
    validateBarberVerification(userId: string): Promise<boolean>;
}
