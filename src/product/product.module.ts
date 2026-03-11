import { Module } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { BrandModel } from 'src/DB/models/brand.model';
import { CategoryModel } from 'src/DB/models/category.model';
import { ProductModel } from 'src/DB/models/product.model'; 
import { JwtService } from '@nestjs/jwt';
import { UsersModule } from 'src/users/users.module';
import { createClient } from 'redis';

@Module({
  imports: [
    BrandModel, 
    CategoryModel, 
    ProductModel,
    UsersModule 
  ],
  controllers: [ProductController],
  providers: [
    ProductService, 
    JwtService,
    {
      provide: 'REDIS_CLIENT',
      useFactory: async () => {
        const client = createClient({
          url: 'redis://127.0.0.1:6379',
        });
        client.on('error', (err) => {
          console.error('Redis Client Error', err);
        });
        await client.connect();
        console.log('Connected to Redis');
        return client;
      }
    },
  ],
})
export class ProductModule {}