import {
  Body,
  Controller,
  Delete,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { GetUser } from 'src/security/decorator';
import { JwtGaurd } from 'src/security/guard';
import { User } from 'src/users/user.entity';
import { TwoFactorService } from './two-factor.service';
import { ApiNoContentResponse, ApiOkResponse } from '@nestjs/swagger';

@Controller('two-factor')
@UseGuards(JwtGaurd)
export class TwoFactorController {
  constructor(private twoFactorService: TwoFactorService) {}

  @ApiOkResponse({ description: 'QR code generated successfully.' })  
  @HttpCode(HttpStatus.OK)
  @Post('initiate')
  async initiateTwoFactor(@GetUser() user: User): Promise<{ qrCode: string }> {
    return this.twoFactorService.initiateTwoFactorSetUp(user);
  }

  @ApiOkResponse({ description: 'Two-factor authentication confirmed successfully.' })  
  @HttpCode(HttpStatus.OK)
  @Post('confirm')
  async confirmTwoFactor(
    @GetUser() user: User,
    @Body('code') code: string,
  ): Promise<string> {
    return this.twoFactorService.confirmTwoFactorSetUp(user, code);
  }

  @ApiNoContentResponse({ description: 'Two-factor authentication disabled successfully.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete('disable')
  async disable(@GetUser() user: User) {
    await this.twoFactorService.disableTwoFactorAuth(user);
  }
}
