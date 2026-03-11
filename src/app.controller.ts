import { Body, Controller, Get, HttpCode, Param, Post, Req, Res } from '@nestjs/common';
import { AppService } from './app.service';
import type { Request } from "express";

@Controller("cats")
export class AppController {
  constructor(private readonly appService: AppService) {}


 @Get()
  getHello(@Req () req : Request, @Res({ passthrough: true }) res: Response) {
    return this.appService.createProduct();
  }
}