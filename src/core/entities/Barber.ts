import { User } from './User';
import { BarberShopEmployee } from './BarberShopEmployee';
import { BarberShopTenant } from './BarberShopTenant';

// Convenience type for the frontend to represent a "Barber" (User + Employee details)
export interface Barber extends User {
    employeeDetails?: BarberShopEmployee;
    currentTenant?: BarberShopTenant;
    specialties?: string[]; // Derived from Services
}
