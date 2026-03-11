import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument, Types } from "mongoose";
import { hash } from "src/common/utils/hashing/hash";
import { OtpEnum } from "src/common/enums/user.enums";
import { emailEvents } from "src/common/utils/events/email.event";
import slugify from "slugify";
@Schema({
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
})
export class Category {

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
    type: String,
    required: true,
  })
  image: string;

  @Prop({
    type: [{ type: mongoose.Schema.Types.ObjectId, ref: "Brand" }],
  })
  brands: Types.ObjectId[];
 }


export type HCategoryDocument = HydratedDocument<Category>;

export const categorySchema = SchemaFactory.createForClass(Category);

categorySchema.pre("save", async function (this: HCategoryDocument) {
  if (this.isModified("name")) {
    this.slug = slugify(this.name, { lower: true });
  }
});

export const CategoryModel = MongooseModule.forFeature([
  {
    name: Category.name,
    schema: categorySchema,
  },
]);