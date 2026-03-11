import { EventEmitter } from "node:events";
import { template } from "../email/verify.email.template";
import { sendEmail } from "../email/send.email";
import { OtpEnum } from "src/common/enums/user.enums";

export const emailEvents = new EventEmitter();

emailEvents.on("confirm-email", async (data) => {
    try {
        data.subject = OtpEnum.EMAIL_VERFICATION;
        data.html = template(data.otp, data.firstName, data.subject);
        await sendEmail(data);
    } catch (error) {
        console.log(`Fail to send email`, error);
    }
});