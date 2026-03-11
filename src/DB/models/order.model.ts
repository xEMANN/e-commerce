import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument, mongo, Types } from "mongoose";
import { orderStatusEnum, PaymentMethodEnum } from "src/common/enums/user.enums";

@Schema({
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
 })
export class Order {

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User",
  })
  user: Types.ObjectId;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "Cart",
  })
  cart: Types.ObjectId;

  @Prop({
    type: Number,
    required: true,
  })
  subTotal: number;

  @Prop({
    type: Number,
    default: 0,
  })
  discount: number;

  @Prop({
    type: Number,
    default: 0,
  })
  total: number;


  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Coupon',
  })
  coupon?: Types.ObjectId; 

  @Prop({
    type: String,
    enum: {
      values: Object.values(orderStatusEnum),
      message: '{Value} is not supported',
    },
    default: orderStatusEnum.PLACED,
  })
  status: Types.ObjectId;

  @Prop({
    type: String,
    enum: {
      values: Object.values(PaymentMethodEnum),
      message: '{Value} is not supported',
    },
    default: PaymentMethodEnum.CASH,
  })
  paymentMethod: string;

  @Prop({
    type: String,
    required: true,
  })
  address: string;
  
  @Prop({
    type: String,
    required: true,
  })
  phone: string;

  @Prop({
    type: String,
  })
  intentId: string;

  @Prop({
    type: String,
  })
  refundId: string;

  @Prop({
    type: Date,
  })
  refundedAt: Date;

 }

export type HOrderDocument = HydratedDocument<Order>;
export const orderSchema = SchemaFactory.createForClass(Order);
export const OrderModel = MongooseModule.forFeature([
  {
    name: Order.name,
    schema: orderSchema,
  },
]);