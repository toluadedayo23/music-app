import { CanActivate, Injectable, UnauthorizedException } from '@nestjs/common';
import { SecurityService } from '../security.service';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(private securityService: SecurityService) {}

  async canActivate(context): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    const apiKey = request.headers['x-api-key'] ?? request.headers['X-API-KEY'];

    if (!apiKey) {
      throw new UnauthorizedException('API Key is missing');
    }

    const user = await this.securityService.getUserByApiKey(apiKey);


    if (!user) {
      throw new UnauthorizedException('Invalid API Key');
    }

    request.user = user;
    return true;
  }
}
