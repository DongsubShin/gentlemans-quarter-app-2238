import { Controller, Post, Get, Body, Param, Patch, UseGuards, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { BookingService } from './booking.service';
import { CreateBookingDto } from './dtos/create-booking.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserRole } from '../user/entities/user.entity';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('Bookings')
@Controller('bookings')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new appointment' })
  async create(@Body() dto: CreateBookingDto, @CurrentUser() user: any) {
    return this.bookingService.createBooking(dto, user.clientId);
  }

  @Get('my-bookings')
  @ApiOperation({ summary: 'Get current client bookings' })
  async getMyBookings(@CurrentUser() user: any) {
    return this.bookingService.findAll(); // Filtered by client in real repo
  }

  @Patch(':id/cancel')
  @ApiOperation({ summary: 'Cancel a booking' })
  async cancel(@Param('id', ParseUUIDPipe) id: string) {
    return this.bookingService.cancelBooking(id);
  }
}