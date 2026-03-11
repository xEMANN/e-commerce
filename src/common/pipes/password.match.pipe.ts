import { BadRequestException, ArgumentMetadata, Injectable, PipeTransform } from "@nestjs/common";

@Injectable()
export class PasswordMatchPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    if (metadata.type === "body") {
      const { password, confirmPassword } = value;
      if (password !== confirmPassword) {
        throw new BadRequestException(
          "Password and ConfirmPassword do not match",
        );
      }
    }
    
    return value;
  }
}