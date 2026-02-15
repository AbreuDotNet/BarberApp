export type BarberVerificationStatus = 'not_submitted' | 'submitted' | 'processing' | 'verified' | 'failed';
export type BaseStatus = 'active' | 'deactivated';

export interface BarberShopTenant {
    id: string;
    creatorId: string;
    shopAddressText: string;
    shopLat?: number;
    shopLng?: number;
    serviceRadiusKm?: number;
    isVerified: boolean;
    verificationStatus: BarberVerificationStatus;
    reasonDeactivated?: string;
    status: BaseStatus;
    createdAt: Date;
    updatedAt: Date;
}
