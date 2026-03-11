import { Module } from '@nestjs/common';
import { CartService } from './cart.service';
import { CartController } from './cart.controller';
import {  UserModel } from 'src/DB/models/user.model';
import { CartModel } from 'src/DB/models/cart.model';
import { ProductModel } from 'src/DB/models/product.model';
import { JwtService } from '@nestjs/jwt';
import { CouponModel } from 'src/DB/models/coupon.model';

@Module({
  imports: [UserModel, CartModel, ProductModel, CouponModel],
  controllers: [CartController],
  providers: [CartService, JwtService],
})
export class CartModule {}
