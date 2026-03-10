export type UUID = string;

export interface User {
  id: UUID;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'barber' | 'client';
}

export interface Service {
  id: UUID;
  name: string;
  description: string;
  price: number;
  durationMinutes: number;
  category: string;
}

export interface Booking {
  id: UUID;
  clientId: UUID;
  barberId: UUID;
  serviceId: UUID;
  startTime: string;
  endTime: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  totalPrice: number;
}

export interface QueueEntry {
  id: UUID;
  clientName: string;
  phoneNumber: string;
  serviceId: UUID;
  joinedAt: string;
  estimatedWaitMinutes: number;
  status: 'waiting' | 'called' | 'completed' | 'cancelled';
}

export interface LoyaltyStatus {
  points: number;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  visitCount: number;
}