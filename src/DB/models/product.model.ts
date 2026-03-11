import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument, Types } from "mongoose";
import { hash } from "src/common/utils/hashing/hash";
import { OtpEnum } from "src/common/enums/user.enums";
import { emailEvents } from "src/common/utils/events/email.event";
import slugify from "slugify";
@Schema({
  timestamps: true,
  toJSON: { virtuals: false },
  toObject: { virtuals: true },
})
export class Product {

  @Prop({
    type: String,
    required: true,
    unique: true,
    minlength: 3,
    maxlength: 100,
  })
  name: string;

  @Prop({
  type: String,
  trim: true,
  lowercase: true,
 })
 slug: string;

    @Prop({
    type: String,
    minlength: 3,
    maxlength: 5000,
  })
  description: string;


  @Prop({
    type: Types.ObjectId,
    ref: "User",
    required: true,
  })
  createdBy: Types.ObjectId;

  @Prop({
    type: [String],
    required: true,
  })
  images: string[];

  @Prop({
    type: Number,
    required: true,
  })
  originalPrice: number;

  @Prop({
    type: Number,
    default: 0,
  })
  discountPercent: number;

  @Prop({
    type: Number,
    required: true,
  })
  salePrice: Number;

  @Prop({
    type: Number,
    required: true,
  })
  stock: Number;

  @Prop({
    type: Number,
    default: 0,
  })
  soldItems: Number;

  @Prop({
    type: { type: mongoose.Schema.Types.ObjectId, ref: "Brand" },
  })
  brands: Types.ObjectId[];

  @Prop({
    type: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  })
  category: Types.ObjectId[];
 }


export type HProductDocument = HydratedDocument<Product>;

export const productSchema = SchemaFactory.createForClass(Product);

productSchema.pre("save", async function (this: HProductDocument) {
  if (this.isModified("name")) {
    this.slug = slugify(this.name, { lower: true });
  }
});

export const ProductModel = MongooseModule.forFeature([
  {
    name: Product.name,
    schema: productSchema,
  },
]);