import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { SecurityService } from 'src/security/security.service';
import { Repository } from 'typeorm';
import { UserResponse } from './dto';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    private readonly securityService: SecurityService,
  ) {}

  async getUsers(): Promise<UserResponse[]> {
    const users: User[] = await this.userRepo.find();

    return plainToInstance(UserResponse, users);
  }

  async getUserByApiKey(apiKey: string): Promise<UserResponse> {
    const user = await this.securityService.getUserByApiKey(apiKey);

    if (!user) {
      throw new UnauthorizedException('Invalid API Key');
    }

    return plainToInstance(UserResponse, user);
  }
}