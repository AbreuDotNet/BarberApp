import { Role } from './Role';

export type UserType = 'normal' | 'barber';
export type UserStatus = 'active' | 'suspended' | 'deactivated';

export interface User {
    id: string;
    userType: UserType;
    name: string;
    lastName: string;
    email: string;
    emailVerified: boolean;
    phoneNumberMasked?: string;
    // passwordHash is usually not kept in the frontend entity
    level: number;
    ratingAvg: number;
    reasonSuspended?: string;
    reasonDeactivated?: string;
    status: UserStatus;
    roleId: string;
    role?: Role; // Optional populated field
    createdAt: Date;
    updatedAt: Date;
}
