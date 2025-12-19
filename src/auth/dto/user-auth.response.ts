import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { UserResponse } from 'src/users/dto';

export class UserAuthResponse {
  @ApiProperty({ description: 'Access token for authentication' })
  @Expose()
  accessToken: string;

  @ApiProperty({ description: 'Refresh token for authentication' })
  @Expose()
  refreshToken: string;

  @ApiProperty({ type: UserResponse, description: 'Authenticated user data' })
  @Type(() => UserResponse)
  @Expose()
  data: UserResponse;

  @ApiProperty({ description: 'Indicates if two-factor authentication is enabled' })
  @Expose()
  isTwoFactorEnabled: boolean;
}
