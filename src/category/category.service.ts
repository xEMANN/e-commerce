import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Model, Types } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Brand } from 'src/DB/models/brand.model';
import { Category } from 'src/DB/models/category.model';
import slugify from 'slugify';
@Injectable()
export class CategoryService {
  constructor(
    @InjectModel(Category.name) private categoryModel: Model<Category>,
    @InjectModel(Brand.name) private brandModel: Model<Brand>,
  ) {}

  async create(createCategoryDto: CreateCategoryDto, image: string) {
    const category = await this.categoryModel.findOne({
      name: createCategoryDto.name,
    });

    if (category) throw new ConflictException("Category Already Exists");

    if (createCategoryDto.brands && createCategoryDto.brands.length > 0) {
      const invalidIds = createCategoryDto.brands.find(
        (id) => !Types.ObjectId.isValid(id),
      );
      
      if (invalidIds) {
        throw new ConflictException(`Invalid Brand ID Format: ${invalidIds}`);
      }

      const foundBrands = await this.brandModel.find({
        _id: { $in: createCategoryDto.brands },
      });

      if (foundBrands.length !== createCategoryDto.brands.length) {
        throw new BadRequestException("Missing Brands Ids");
      }
    }

    const newCategory = await this.categoryModel.create({
      ...createCategoryDto,
      image,
    });

    return newCategory;
  }

  async findAll() {
    return await this.categoryModel.find();
  }

  async findOne(id: string) {
    return await this.categoryModel.findById(id);
  }

  async update(id: string, updateCategoryDto: UpdateCategoryDto) {
  if (updateCategoryDto.name) {
  updateCategoryDto['slug'] = slugify(updateCategoryDto.name, { 
    lower: true, 
    replacement: ' ' 
  });
}

  const category = await this.categoryModel.findByIdAndUpdate(
    id,
    { $set: updateCategoryDto },
    { new: true }
  );

  if (!category) {
    throw new NotFoundException("Category Not Found");
  }

  return category;
}

  remove(id: number) {
    return `This action removes a #${id} category`;
  }
}
