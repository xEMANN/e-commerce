import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Model, Types } from 'mongoose';
import { Brand } from 'src/DB/models/brand.model';
import { Product } from 'src/DB/models/product.model';
import { Category } from 'src/DB/models/category.model';
import { InjectModel } from '@nestjs/mongoose';
import slugify from 'slugify';

@Injectable()
export class ProductService {
  constructor(
    @InjectModel(Brand.name) private brandModel: Model<Brand>,
    @InjectModel(Category.name) private categoryModel: Model<Category>,
    @InjectModel(Product.name) private productModel: Model<Product>,
  ) {}

  async create(
    createProductDto: CreateProductDto,
    userId: Types.ObjectId,
    files: Express.Multer.File[],
  ) {
    const brandsExists = await this.brandModel.findById(createProductDto.brands);
    if (!brandsExists) throw new NotFoundException('Brand Not Found');

    const categoryExists = await this.categoryModel.findById(createProductDto.category);
    if (!categoryExists) throw new NotFoundException('Category Not Found');

    const images: string[] = [];
    if (files && files.length > 0) {
      files.forEach((file) => {
        images.push(`./src/uploads/products/${file.filename}`);
      });
    }

    const generatedSlug = slugify(createProductDto.name, { 
      lower: true,      
      replacement: '-', 
      remove: /[*+~.()'"!:@]/g 
   });

    const product = await this.productModel.create({
      ...createProductDto,
      slug: generatedSlug,
      images,
      createdBy: userId,
      brands: [createProductDto.brands],
      category: [createProductDto.category],
      salePrice: Number(createProductDto.salePrice),
      stock: Number(createProductDto.stock),
    });

    return product;
  }

  async findAll() {
    return await this.productModel.find();
  }
}