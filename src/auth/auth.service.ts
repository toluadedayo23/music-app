import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as argon from 'argon2';
import { plainToInstance } from 'class-transformer';
import { ArtistService } from 'src/artist/artist.service';
import { ArtistResponse } from 'src/artist/dto';
import { TwoFactorLoginRequest } from 'src/two-factor/dto/two-factor-login.request';
import { TwoFactorService } from 'src/two-factor/two-factor.service';
import { CreateUserDTO, UserResponse, UserRole } from 'src/users/dto';
import { User } from 'src/users/user.entity';
import { Repository } from 'typeorm';
import { v4 as uuid4 } from 'uuid';
import { JwtPayload, LoginDTO, UserAuthResponse } from './dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,

    private artistService: ArtistService,

    private jwtService: JwtService,

    private config: ConfigService,

    private twoFactorService: TwoFactorService,
  ) {}

  async signUp(request: CreateUserDTO): Promise<UserResponse> {
    const user = this.createUser(request, UserRole.CUSTOMER);

    return plainToInstance(UserResponse, user);
  }

  async signUpArtist(request: CreateUserDTO): Promise<ArtistResponse> {
    const user = await this.createUser(request, UserRole.ARTIST);

    const response: ArtistResponse = await this.artistService.addArtist(user);

    return response;
  }

  async signUpApiKeyUser(request: CreateUserDTO): Promise<UserResponse> {
    const user = await this.createUser(request, UserRole.API_KEY_USER, uuid4());

    return plainToInstance(UserResponse, user);
  }

  async login(loginDTO: LoginDTO): Promise<UserAuthResponse> {
    const user = await this.validateUser(loginDTO);

    if (user.isTwoFactorEnabled) {
      const temp2FAToken = await this.createTemp2FAToken(user);

      return plainToInstance(UserAuthResponse, {
        accessToken: temp2FAToken,
        refreshToken: null,
        data: user,
        isTwoFactorEnabled: true,
      });
    }

    return this.generateTokens(user);
  }

  async loginWith2FA(
    user: User,
    request: TwoFactorLoginRequest,
  ): Promise<UserAuthResponse> {
    const twoFactorUser = await this.userRepo.findOneBy({
      id: user.id,
      isTwoFactorEnabled: true,
    });

    if (
      !twoFactorUser ||
      !twoFactorUser.isTwoFactorEnabled ||
      !twoFactorUser.twoFASecret
    ) {
      throw new UnauthorizedException('Authentication failed');
    }

    const isCodeValid = await this.twoFactorService.verifyTwoFactorCode(
      twoFactorUser.twoFASecret!,
      request.code,
    );

    if (!isCodeValid) {
      throw new UnauthorizedException('Invalid 2FA code');
    }

    return this.generateTokens(twoFactorUser);
  }

  async refreshTokens(refreshToken: string) {
    try {
      const payload = await this.jwtService.verifyAsync(refreshToken, {
        secret: this.config.get<string>('JWT_REFRESH_SECRET'),
      });

      const user = await this.userRepo.findOneBy({ id: payload.sub });
      if (!user) throw new UnauthorizedException('User not found');

      return this.generateTokens(user);
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  private async generateTokens(user: User) {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
      firstName: user.firstName,
      lastName: user.lastName,
    };

    const accessToken = await this.jwtService.signAsync(payload, {
      secret: this.config.get<string>('JWT_SECRET'),
      expiresIn: this.config.get<string>('JWT_EXPIRES_IN') as any,
    });

    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: this.config.get<string>('JWT_REFRESH_SECRET'),
      expiresIn: this.config.get<string>('JWT_REFRESH_EXPIRES_IN') as any,
    });

    return plainToInstance(UserAuthResponse, {
      accessToken,
      refreshToken,
      data: user,
      isTwoFactorEnabled: false,
    });
  }

  private async createTemp2FAToken(user: User): Promise<string> {
    const payload = {
      sub: user.id,
      email: user.email,
      is2FAPending: true,
    };

    const temp2FAToken = await this.jwtService.signAsync(payload, {
      secret: this.config.get<string>('JWT_2FA_SECRET'),
      expiresIn: '5m',
    });

    return temp2FAToken;
  }

  private async validateUser(loginDTO: LoginDTO): Promise<User> {
    const user: User | null = await this.userRepo.findOneBy({
      email: loginDTO.email,
    });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    const passwordMatched = await argon.verify(
      user.password,
      loginDTO.password,
    );
    if (!passwordMatched) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return user;
  }

  async findUserById(id: number): Promise<User> {
    const user = await this.userRepo.findOneBy({ id });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  private async createUser(
    request: CreateUserDTO,
    role: UserRole,
    apiKey?: string,
  ): Promise<User> {
    if (await this.userRepo.existsBy({ email: request.email })) {
      throw new ConflictException('Email already exists');
    }

    const hash = await argon.hash(request.password);
    request.password = hash;

    return this.userRepo.save({
      ...request,
      password: hash,
      apiKey: apiKey,
      role: role,
    });
  }
}
