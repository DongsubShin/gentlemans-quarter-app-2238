import api from './axios';
import { Booking, Service, QueueEntry } from '../../types';

export const bookingService = {
  getServices: () => api.get<Service[]>('/services'),
  
  getBookings: (params?: any) => api.get<Booking[]>('/bookings', { params }),
  
  createBooking: (data: Partial<Booking>) => api.post<Booking>('/bookings', data),
  
  getLiveQueue: () => api.get<QueueEntry[]>('/queue/live'),
  
  joinQueue: (data: { clientName: string; phoneNumber: string; serviceId: string }) => 
    api.post<QueueEntry>('/queue/join', data),
};