import { BaseStatus } from './BarberShop';

export interface BarberShopEmployee {
    id: string;
    barberShopTenantId: string;
    userId: string;
    userAcceptVerification: boolean;
    fullAccess: boolean;
    status: BaseStatus;
    createdAt: Date;
    updatedAt: Date;
}
