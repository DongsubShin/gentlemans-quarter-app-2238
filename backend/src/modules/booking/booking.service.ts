import { Injectable, BadRequestException, ConflictException } from '@nestjs/common';
import { BaseService } from '../../common/services/base.service';
import { Booking, BookingStatus } from './entities/booking.entity';
import { BookingRepository } from './booking.repository';
import { CreateBookingDto } from './dtos/create-booking.dto';
import { ServiceRepository } from '../service/service.repository';

@Injectable()
export class BookingService extends BaseService<Booking> {
  constructor(
    private readonly bookingRepo: BookingRepository,
    private readonly serviceRepo: ServiceRepository,
  ) {
    super(bookingRepo, 'Booking');
  }

  async createBooking(dto: CreateBookingDto, clientId: string): Promise<Booking> {
    const service = await this.serviceRepo.findById(dto.serviceId);
    if (!service) throw new BadRequestException('Service not found');

    const scheduledDate = new Date(dto.scheduledAt);
    
    // Check for overlaps
    const overlap = await this.bookingRepo.findOverlap(
      dto.barberId, 
      scheduledDate, 
      service.duration
    );

    if (overlap) {
      throw new ConflictException('Barber is already booked for this time slot');
    }

    return this.bookingRepo.create({
      ...dto,
      clientId,
      scheduledAt: scheduledDate,
      status: BookingStatus.CONFIRMED,
    });
  }

  async cancelBooking(id: string): Promise<Booking> {
    return this.update(id, { status: BookingStatus.CANCELLED });
  }
}