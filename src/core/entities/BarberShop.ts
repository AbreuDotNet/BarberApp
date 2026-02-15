export type BaseStatus = 'active' | 'deactivated';

export interface BarberShop {
    id: string;
    creatorId: string;
    shopName: string;
    bio?: string;
    acceptsRemote: boolean;
    remoteServiceRadiusKm?: number;
    reasonDeactivated?: string;
    status: BaseStatus;
    createdAt: Date;
    updatedAt: Date;
}
