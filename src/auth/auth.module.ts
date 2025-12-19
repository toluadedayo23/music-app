import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ArtistModule } from 'src/artist/artist.module';
import { Playlist } from 'src/playlists/playlist.entity';
import { TwoFactorModule } from 'src/two-factor/two-factor.module';
import { User } from 'src/users/user.entity';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, Playlist]),
    ArtistModule,
    TwoFactorModule,
  ],
  providers: [
    AuthService
  ],
  controllers: [AuthController]
})
export class AuthModule {}
