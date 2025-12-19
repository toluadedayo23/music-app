import { Controller, Get, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { UserResponse } from './dto';
import { ApiKeyGuard } from 'src/security/guard';
import { GetUser } from 'src/security/decorator';
import { User } from './user.entity';
import { ApiOkResponse } from '@nestjs/swagger';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @ApiOkResponse({ description: 'List of users retrieved successfully.', isArray: true, type: UserResponse })
  @Get()
  async getUsers(): Promise<UserResponse[]> {
    return this.userService.getUsers();
  }

  @ApiOkResponse({ description: 'User retrieved successfully by API key.', type: UserResponse })
  @Get('api-key')
  @UseGuards(ApiKeyGuard)
  async getUserByApiKey(@GetUser() user: User): Promise<UserResponse> {
    return this.userService.getUserByApiKey(user.apiKey);
  }
}
