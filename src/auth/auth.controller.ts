import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDTO, UserResponse } from 'src/users/dto';
import { ArtistResponse } from 'src/artist/dto';
import { LoginDTO } from './dto';
import { GetUser } from '../security/decorator';
import { User } from 'src/users/user.entity';
import { TwoFactorLoginRequest } from 'src/two-factor/dto';
import { JwtTwoFactorGuard } from '../security/guard';
import { ApiBearerAuth, ApiCreatedResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Authentication API')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @ApiCreatedResponse({
    description: 'User successfully registered',
    type: UserResponse,
  })
  @Post('signup')
  async signUp(@Body() request: CreateUserDTO): Promise<UserResponse> {
    return await this.authService.signUp(request);
  }

  @ApiCreatedResponse({
    description: 'Artist successfully registered',
    type: ArtistResponse,
  })
  @Post('signup/artist')
  async signUpArtist(@Body() request: CreateUserDTO): Promise<ArtistResponse> {
    return await this.authService.signUpArtist(request);
  }

  @ApiCreatedResponse({
    description: 'API Key User successfully registered',
    type: UserResponse,
  })
  @Post('signup/api-key-user')
  async signUpApiKeyUsers(
    @Body() request: CreateUserDTO,
  ): Promise<UserResponse> {
    return await this.authService.signUpApiKeyUser(request);
  }

  @ApiOkResponse({
    description: 'User successfully logged in',
    schema: {
      type: 'object',
      properties: {
        accessToken: { type: 'string' },
        refreshToken: { type: 'string' },
      },
    },
  })
  @HttpCode(HttpStatus.OK)
  @Post('login')
  login(
    @Body() loginDTO: LoginDTO,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    return this.authService.login(loginDTO);
  }

  @ApiBearerAuth()
  @ApiOkResponse({
    description: 'User successfully logged in with 2FA',
    schema: {
      type: 'object',
      properties: {
        accessToken: { type: 'string' },
        refreshToken: { type: 'string' },
      },
    },
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtTwoFactorGuard)
  @Post('login/2fa')
  loginWith2FA(
    @GetUser() user: User,
    @Body() request: TwoFactorLoginRequest,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    return this.authService.loginWith2FA(user, request);
  }

  @ApiOkResponse({
    description: 'Tokens successfully refreshed',
    schema: {
      type: 'object',
      properties: {
        accessToken: { type: 'string' },
        refreshToken: { type: 'string' },
      },
    },
  })
  @HttpCode(HttpStatus.OK)
  @Post('refresh')
  async refresh(
    @Body('refreshToken') refreshToken: string,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    return this.authService.refreshTokens(refreshToken);
  }
}
