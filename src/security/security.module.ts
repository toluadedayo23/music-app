import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/users/user.entity';
import { ApiKeyGuard, RolesGuard } from './guard';
import { SecurityService } from './security.service';
import { JwtTwoFactorStrategy } from './strategy/jwt-2fa-strategy';
import { JwtStrategy } from './strategy/jwt-strategy';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    JwtModule.register({
      global: true,
    }),
  ],
  providers: [
    SecurityService,
    JwtStrategy,
    RolesGuard,
    JwtTwoFactorStrategy,
    ApiKeyGuard,
  ],
  exports: [SecurityService, RolesGuard, ApiKeyGuard],
})
export class SecurityModule {}
