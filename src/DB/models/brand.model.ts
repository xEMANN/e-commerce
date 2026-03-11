import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";
import { hash } from "src/common/utils/hashing/hash";
import { OtpEnum } from "src/common/enums/user.enums";
import { emailEvents } from "src/common/utils/events/email.event";
import slugify from "slugify";
@Schema({
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
})
export class Brand {

  @Prop({
    type: String,
    required: true,
    unique: true,
    minlength: 3,
    maxlength: 50,
  })
  name: string;

  @Prop({
    type: String,
    minlength: 3,
    maxlength: 50,
  })
  slug: string;

  @Prop({
    type: Types.ObjectId,
    ref: "User",
    required: true,
  })
  createdBy: Types.ObjectId;

  @Prop({
    type: String,
    required: true,
  })
  image: string;
 }


export type HBrandDocument = HydratedDocument<Brand>;

export const brandSchema = SchemaFactory.createForClass(Brand);

brandSchema.pre("save", async function (this: HBrandDocument) {
  if (this.isModified("name")) {
    this.slug = slugify(this.name, { lower: true });
  }
});

export const BrandModel = MongooseModule.forFeature([
  {
    name: Brand.name,
    schema: brandSchema,
  },
]);