export type RoleType = 'superadmin' | 'admin' | 'user';

export interface Role {
    id: string;
    name: string;
    rol: RoleType;
    isDefault: boolean;
    createdAt: Date;
    updatedAt: Date;
}
