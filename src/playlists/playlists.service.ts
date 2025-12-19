import { Injectable, NotFoundException } from '@nestjs/common';
import { In, Repository } from 'typeorm';
import { Playlist } from './playlist.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Song } from 'src/songs/song.entity';
import { User } from 'src/users/user.entity';
import { CreatePlayListDto } from './dto/create-playlist.dto';
import { PlayListResponse } from './dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class PlaylistsService {
  constructor(
    @InjectRepository(Playlist)
    private playListRepo: Repository<Playlist>,

    @InjectRepository(Song)
    private songsRepo: Repository<Song>,

    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async create(playListDTO: CreatePlayListDto): Promise<PlayListResponse> {
    const playList = new Playlist();
    playList.name = playListDTO.name;

    const songs = await this.songsRepo.findBy({
      id: In(playListDTO.songs),
    });
    playList.songs = songs;

    const user = await this.userRepo.findOneBy({ id: playListDTO.user });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    playList.user = user;

    const savedPlayList = await this.playListRepo.save(playList);

    const fullPlayList = await this.playListRepo.findOne({
        where : {id: savedPlayList.id},
        relations: ["songs", "songs.artists", "songs.artists.user", "user"]
    })

    return plainToInstance(PlayListResponse, fullPlayList)
  }

//   private mapPlayListToResponse(playList: Playlist): PlayListResponse {
//     return {
//       id: playList.id,
//       name: playList.name,
//       songs: playList.songs.map((song) => ({
//         id: song.id,
//         title: song.title,
//         releasedDate: song.releasedDate,
//         duration: song.duration,
//         lyrics: song.lyrics,
//         artists: song.artists.map((artist) => ({
//           id: artist.id,
//           name: artist.user.firstName + ' ' + artist.user.lastName,
//         })),
//         playList: { id: playList.id, name: playList.name },
//       })),
//       user: {
//         id: playList.id,
//         name: playList.user.firstName + ' ' + playList.user.lastName,
//       },
//     };
//   }
}
