import { Transform } from "class-transformer";
import {
  IsArray,
  IsMongoId,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from "class-validator";
import { Types } from "mongoose";

export class UpdateCategoryDto {
  @IsString()
  @IsOptional()
  @MinLength(3)
  @MaxLength(25)
  name?: string;

  @IsString()
  @IsOptional()
  @MinLength(3)
  @MaxLength(5000)
  description?: string;

  @IsMongoId()
  @IsOptional()
  createdBy?: Types.ObjectId;

  @IsString()
  @IsOptional()
  image?: string;

  @IsOptional()
  @Transform(({ obj }) => {
    const brands = Object.keys(obj)
      .filter((key) => key.startsWith('brand['))
      .map((key) => obj[key]);
    
    if (brands.length > 0) return brands;
    return typeof obj.brands === 'string' ? [obj.brands] : obj.brands;
  })
  @IsArray()
  @IsMongoId({ each: true })
  brands?: Types.ObjectId[];
}