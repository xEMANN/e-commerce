import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { UserModel } from 'src/DB/models/user.model';
import { CartModel } from 'src/DB/models/cart.model';
import { CouponModel } from 'src/DB/models/coupon.model';
import { ProductModel } from 'src/DB/models/product.model';
import { OrderModel } from 'src/DB/models/order.model';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports: [UserModel, OrderModel, ProductModel, CouponModel, CartModel],
  controllers: [OrderController],
  providers: [OrderService, JwtService],
})
export class OrderModule {}
