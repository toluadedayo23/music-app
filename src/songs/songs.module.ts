import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Artist } from 'src/artist/artist.entity';
import { Playlist } from 'src/playlists/playlist.entity';
import { SecurityModule } from 'src/security/security.module';
import { Song } from './song.entity';
import { SongsController } from './songs.controller';
import { SongsService } from './songs.service';

// const mockSongsService = {
//   findAll(): any[]{
//     return [{id: 1, title: 'SAMIADOT', artists: ['Kendrick Lamar'], releasedDate: "2011-10-21", duration: "08:45"}];
//   }
// };

@Module({
  imports: [
    TypeOrmModule.forFeature([Song, Artist, Playlist]),
    SecurityModule
  ],
  controllers: [SongsController],
  providers: [SongsService]
})
export class SongsModule {}

// @Module({
//   controllers: [SongsController],
//   providers: [{provide: SongsService, useValue: mockSongsService}]
// })
// export class SongsModule {}

// @Module({
//   controllers: [SongsController],
//   providers: [SongsService,{provide: 'CONNECTION', useValue: connection}]
// })
// export class SongsModule {}
