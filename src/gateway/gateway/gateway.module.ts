import { Module } from '@nestjs/common';
import { RealTimeGateway } from './gateway';
import { UserModel } from 'src/DB/models/user.model';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports: [UserModel],
  providers: [RealTimeGateway, JwtService],
  controllers: [],
})
export class GatewayModule {}