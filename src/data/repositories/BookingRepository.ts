import { Appointment } from '../../core/entities/Appointment';

export interface BookingRepository {
    createAppointment(appointment: Omit<Appointment, 'id'>): Promise<Appointment>;
    getAppointmentsForBarber(barberShopEmployeeId: string, date: Date): Promise<Appointment[]>;
    getAppointmentsForClient(clientId: string): Promise<Appointment[]>;
}
