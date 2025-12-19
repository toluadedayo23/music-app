import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SecurityService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>
  ) {}

  async getUserByApiKey(apiKey: string): Promise<User | null> {
    return await this.userRepo.findOne({ where: { apiKey } });
  }
}
