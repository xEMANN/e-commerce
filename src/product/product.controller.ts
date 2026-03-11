import { Controller, Get, Post, Body, BadRequestException, UseInterceptors, UseGuards, Req, UploadedFiles, Inject } from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'node:path';
import { AuthGuard } from 'src/common/guard/auth.guard';
import type {  RedisClientType } from 'redis';
import { CacheInterceptor } from 'src/common/interceptors/cache.interceptor';

@Controller('api/product')
export class ProductController {
  constructor(
    private readonly productService: ProductService,
    @Inject('REDIS_CLIENT') private readonly redisClient: RedisClientType,
  ) {}

  @Post() 
  @UseGuards(AuthGuard)
  @UseInterceptors(
    FilesInterceptor('images', 5, {
      storage: diskStorage({
        destination: './src/uploads/products',
        filename: (req, file, callback) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          callback(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
        },
      }),
      limits: { fileSize: 5 * 1024 * 1024 },
      fileFilter: (req, file, callback) => {
        if (!file.mimetype.startsWith('image/')) {
          return callback(new BadRequestException('Only Images Are Allowed!'), false);
        }
        callback(null, true);
      },
    }),
  )
  async create(
    @Body() createProductDto: CreateProductDto,
    @UploadedFiles() files: Express.Multer.File[],
    @Req() req: any,
  ) {
    const userId = req.user.id;
    return await this.productService.create(createProductDto, userId, files);
  }
  
  @UseInterceptors(CacheInterceptor)
  @Get()
  findAll(){
    return this.productService.findAll();
  }
  @Get('test')
  async test() {
    const cachedUser = await this.redisClient.get('user');
    let user;

    if (!cachedUser) {
      user = { message: `Done at ${Date.now()}`, username: 'Eman' };
      await this.redisClient.set('user', JSON.stringify(user), {
         expiration: { type: 'EX', value: 10 },
      });
    }
    
    return user;
  }
}