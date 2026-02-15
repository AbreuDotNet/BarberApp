export interface Appointment {
    id: string;
    clientId: string; // User ID
    barberShopEmployeeId: string; // Specific Barber
    barberShopServiceId: string; // Specific Service
    barberShopTenantId: string; // Location
    date: Date;
    status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
    price: number;
    durationMinutes: number;
    createdAt: Date;
    updatedAt: Date;
}
