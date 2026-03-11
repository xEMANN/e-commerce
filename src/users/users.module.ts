import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { User, userSchema } from 'src/DB/models/user.model'; 

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: userSchema }])
  ],
  controllers: [UsersController],
  providers: [UsersService],
  
  exports: [MongooseModule, UsersService] 
})
export class UsersModule {}