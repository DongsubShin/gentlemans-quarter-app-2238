import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { BarberModule } from './modules/barber/barber.module';
import { ClientModule } from './modules/client/client.module';
import { BookingModule } from './modules/booking/booking.module';
import { QueueModule } from './modules/queue/queue.module';
import { ServiceModule } from './modules/service/service.module';
import { LoyaltyModule } from './modules/loyalty/loyalty.module';
import { PaymentModule } from './modules/payment/payment.module';
import { NotificationModule } from './modules/notification/notification.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: +process.env.DB_PORT,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      autoLoadEntities: true,
      synchronize: false, // Use migrations for production
    }),
    AuthModule,
    UserModule,
    BarberModule,
    ClientModule,
    BookingModule,
    QueueModule,
    ServiceModule,
    LoyaltyModule,
    PaymentModule,
    NotificationModule,
    AnalyticsModule,
  ],
})
export class AppModule {}