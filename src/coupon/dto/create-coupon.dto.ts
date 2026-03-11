import {
  IsNotEmpty,
  IsNumber,
  IsString,
  IsUppercase,
  Max,
  Min,
  IsDateString,
} from 'class-validator';

export class CreateCouponDto {
  @IsString()
  @IsNotEmpty()
  @IsUppercase()
  code: string;

  @IsNumber()
  @Min(1)
  @Max(100)
  discountPercent: number;

  @IsNotEmpty()
  @IsDateString() 
  expiresAt: Date;
}