import { Module } from '@nestjs/common';
import { SeedService } from './seed.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Artist } from 'src/artist/artist.entity';
import { User } from 'src/users/user.entity';
import { Song } from 'src/songs/song.entity';
import { Playlist } from 'src/playlists/playlist.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Artist, Song, Playlist])],
  providers: [SeedService],
  exports: [SeedService],
})
export class SeedModule {}
