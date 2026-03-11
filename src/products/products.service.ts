import { Injectable } from '@nestjs/common';
import {  IsignupDTO } from './dto/create-product.dto';

@Injectable()
export class ProductsService {
  create(createProductDto: IsignupDTO) {
    return 'This action adds a new product';
  }

  findAll() {
    return `This action returns all products`;
  }

  findOne(id: number) {
    return `This action returns a #${id} product`;
  }

  update(id: number, updateProductDto: any) {
    return `This action updates a #${id} product`;
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}
