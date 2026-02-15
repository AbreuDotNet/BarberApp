export type BaseStatus = 'active' | 'deactivated';

export interface Service {
    id: string;
    barberShopId: string;
    name: string;
    description: string;
    features?: string[];
    cost?: number;
    price: number;
    includingHomeService: boolean;
    status: BaseStatus;
    createdAt: Date;
    updatedAt: Date;
}
