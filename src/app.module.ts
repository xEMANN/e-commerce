import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { resolve } from 'node:path';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ProductsModule } from './products/products.module';
import { MongooseModule } from '@nestjs/mongoose';
import { logger, LoggerMiddleware } from './middleware/logger.middleware';
import { BrandModule } from './brand/brand.module';
import { CategoryModule } from './category/category.module';
import { ProductModule } from './product/product.module';
import { CouponModule } from './coupon/coupon.module';
import { CartModule } from './cart/cart.module';
import { OrderModule } from './order/order.module';
import { PaymentService } from './payment/payment.service';
import { PaymentModule } from './payment/payment.module';
import { GatewayModule } from './gateway/gateway/gateway.module';


@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: resolve("./config/dev.env"),
      isGlobal: true,
    }),
    MongooseModule.forRootAsync({
      useFactory: () => ({
        uri: process.env.DB_URI,
        serverSelectionTimeoutMS: 5000,
        connectionFactory: (connection) => {
          if (connection.readyState === 1) {
            console.log('MongoDB connected successfully');
          }
          connection.on('connected', () => {
            console.log('MongoDB connected successfully');
          });
          connection.on('error', (err) => {
            console.log('MongoDB connection error:', err);
          });
          return connection;
        },
      }),
    }),
    AuthModule,
    UsersModule,
    ProductsModule,
    BrandModule,
    CategoryModule,
    ProductModule,
    CouponModule,
    CartModule,
    OrderModule,
    PaymentModule,
    GatewayModule,
  ],
  controllers: [AppController],
  providers: [AppService, PaymentService],
})
export class AppModule implements NestModule {
  configure( consumer: MiddlewareConsumer) {
    consumer.apply(logger).forRoutes("auth");
  } 
}