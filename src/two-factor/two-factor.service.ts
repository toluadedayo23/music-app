import {
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as QRCode from 'qrcode';
import * as speakeasy from 'speakeasy';
import { User } from 'src/users/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TwoFactorService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>
  ) {}

  async initiateTwoFactorSetUp(user: User): Promise<{ qrCode: string }> {
    user = await this.findUserById(user.id);

    if (user.isTwoFactorEnabled) {
      throw new UnprocessableEntityException(
        'Two-factor authentication is already enabled for this user.',
      );
    }

    const issuer = 'N-Fundamentals';
    const label = `${issuer} ${user.email}`;

    let otpauth_url: string;

    if (user.isTwoFactorEnabled) {
      const otpauthURL = speakeasy.otpauthURL({
        secret: user.twoFASecret!,
        label,
        issuer,
        encoding: 'base32',
      });
    } else {
      const secret = speakeasy.generateSecret({
        name: label,
        issuer,
      });

      await this.updateTwoFASecret(user, secret.base32);

      otpauth_url = secret.otpauth_url!;
    }

    const qrCode = await QRCode.toDataURL(otpauth_url!);

    return { qrCode };
  }

  async confirmTwoFactorSetUp(user: User, code: string) {
    user = await this.findUserById(user.id);

    if (!user.twoFASecret) {
      throw new UnprocessableEntityException(
        'Two-factor authentication setup not initiated for this user.',
      );
    }

    const isCodeValid = await this.verifyTwoFactorCode(user.twoFASecret!, code);

    if (isCodeValid) {
      user.isTwoFactorEnabled = true;
      await this.userRepo.save(user);
    }

    return isCodeValid === true
      ? 'two-factor authentication enabled'
      : 'invalid code';
  }

  async verifyTwoFactorCode(secret: string, code: string): Promise<boolean> {
    return speakeasy.totp.verify({
      secret,
      encoding: 'base32',
      token: code,
      window: 1,
    });
  }

  async disableTwoFactorAuth(user: User) {
    user = await this.findUserById(user.id);

    user.isTwoFactorEnabled = false;

    await this.updateTwoFASecret(user, null);
  }

  private async findUserById(id: number): Promise<User> {
    const user: User | null = await this.userRepo.findOneBy({ id: id });

    if (!user) {
      throw new NotFoundException('User does not exist');
    }

    return user;
  }

  private async updateTwoFASecret(
    user: User,
    secret: string | null,
  ): Promise<void> {
    user.twoFASecret = secret;
    await this.userRepo.save(user);
  }
}
