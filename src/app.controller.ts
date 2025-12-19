import { Controller, Get, UseGuards } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { AppService } from './app.service';
import { GetUser } from './security/decorator';
import { JwtGaurd } from './security/guard';
import { UserResponse } from './users/dto';
import { User } from './users/user.entity';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @UseGuards(JwtGaurd)
  @Get('profile')
  getProfile(@GetUser() user: User): UserResponse {
    console.log('user', user);
    return plainToInstance(UserResponse, user);
  }
}
