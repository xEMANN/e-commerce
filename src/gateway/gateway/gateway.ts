import { UseGuards } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import {
    ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
} from '@nestjs/websockets';
import { Model } from 'mongoose';
import { Socket } from 'socket.io';
import { User } from 'src/DB/models/user.model';
import { AuthGuard, SocketWithUsers } from './auth.guard';


@WebSocketGateway({
  cors: {
    origin: '*',
  },
  namespace: 'public',
})
export class RealTimeGateway implements OnGatewayConnection, OnGatewayDisconnect 
{
    constructor(
    private readonly jwtService: JwtService,
    @InjectModel(User.name) private readonly userModel: Model<User>,
  ) {}

    async handleConnection(client: Socket) {
        console.log(client.handshake.headers.authorization);

        const token = client.handshake.headers.authorization as string;

        const payload = await this.jwtService.verify(token, { secret: process.env.ACCESS_TOKEN_SECRET });

        const user = await this.userModel.findById(payload.id);

        console.log(user);

        console.log(payload);

        console.log(`Client connected: ${client.id}`);
    }

    handleDisconnect(client: Socket) { 
        console.log(`Client disconnected: ${client.id}`);
    }
  @UseGuards(AuthGuard)
  @SubscribeMessage('sayHi')
  handleEvent(@MessageBody() data: string, @ConnectedSocket() client: Socket,
  ): string {
    console.log('User', (client as SocketWithUsers).user);
    console.log({data });
    client.emit('sayHi', 'Received Data');
    return data;
  }
}