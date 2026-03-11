import { Module } from '@nestjs/common';
import { BrandService } from './brand.service';
import { BrandController } from './brand.controller';
import { MongooseModule } from '@nestjs/mongoose/dist/mongoose.module';

import { Brand, brandSchema } from 'src/DB/models/brand.model';

@Module({
  imports: [MongooseModule.forFeature([{ name: Brand.name, schema: brandSchema }])],
  controllers: [BrandController],
  providers: [BrandService],
})
export class BrandModule {}
