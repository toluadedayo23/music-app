import { Module } from '@nestjs/common';
import { ArtistController } from './artist.controller';
import { ArtistService } from './artist.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Artist } from './artist.entity';
import { User } from 'src/users/user.entity';
import { Song } from 'src/songs/song.entity';
import { TwoFactorModule } from 'src/two-factor/two-factor.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Artist, User, Song])
  ],
  controllers: [ArtistController],
  providers: [ArtistService],
  exports: [ArtistService]
})
export class ArtistModule {}
