import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class TwoFactorLoginRequest {

  @ApiProperty({ description: 'The two-factor authentication code.' })
  @IsString()
  @IsNotEmpty()
  code: string;
}
