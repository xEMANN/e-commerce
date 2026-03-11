import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";
import { hash } from "src/common/utils/hashing/hash";
import { OtpEnum } from "src/common/enums/user.enums";
import { emailEvents } from "src/common/utils/events/email.event";

@Schema({
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
})
export class Otp {

  @Prop({
    type: String,
    required: true,
  })
  code: string;

  @Prop({
    type: Date,
  })
  expiredAt: Date;

  @Prop({
    type: String,
    enum: OtpEnum,
    required: true,
  })
  type: string;

  @Prop({
    type: Types.ObjectId,
    ref: "User",
    required: true,
  })
  createdBy: Types.ObjectId;
}

export type HOtpDocument = HydratedDocument<Otp>;

export const otpSchema = SchemaFactory.createForClass(Otp);

otpSchema.index({ expiredAt: 1 }, { expireAfterSeconds: 0 }); 
otpSchema.pre(
  "save",
  async function (this: HOtpDocument & { wasNew: boolean; plainOtp?: string }) {
    this.wasNew = this.isNew;
    if (this.isModified("code")) {
      this.plainOtp = this.code;
      this.code = await hash(this.code);
      await this.populate("createdBy");
    }
  },
);

otpSchema.post("save", async function (doc, next) {
  const that = this as HOtpDocument & { wasNew?: boolean; plainOtp?: string };

  console.log({
    wasNew: that.wasNew,
    otp: that.plainOtp,
    email: (that.createdBy as any).email,
  });
  if (that.wasNew && that.plainOtp) {
    emailEvents.emit("confirm-email", {
        to: (that.createdBy as any).email,
        otp: that.plainOtp,
        firstName: (that.createdBy as any).firstName,
    })
  }
});
export const OtpModel = MongooseModule.forFeature([
  {
    name: Otp.name,
    schema: otpSchema,
  },
]);