import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class AnalyticsService {
  constructor(private dataSource: DataSource) {}

  async getDashboardStats() {
    const revenue = await this.dataSource.query(`
      SELECT SUM(amount) as total FROM payments WHERE status = 'paid'
    `);

    const bookingVolume = await this.dataSource.query(`
      SELECT COUNT(*) as count, DATE(scheduled_at) as date 
      FROM bookings 
      GROUP BY DATE(scheduled_at) 
      ORDER BY date DESC LIMIT 7
    `);

    return {
      totalRevenue: revenue[0].total || 0,
      weeklyBookings: bookingVolume,
    };
  }
}