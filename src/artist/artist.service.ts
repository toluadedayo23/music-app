import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { User } from 'src/users/user.entity';
import { Repository } from 'typeorm';
import { Artist } from './artist.entity';
import { ArtistResponse } from './dto';

@Injectable()
export class ArtistService {
  constructor(
    @InjectRepository(Artist)
    private readonly artistRepo: Repository<Artist>
  ) {}

  async addArtist(user: User): Promise<ArtistResponse> {

    const artist = new Artist();
    artist.user = user;

    const saved = await this.artistRepo.save(artist);
    saved.user = user;

    return plainToInstance(ArtistResponse, saved);
  }

  async getArtists(): Promise<ArtistResponse[]>{
    const artists = await this.artistRepo.find({
      relations: ["user"]
    });

    return plainToInstance(ArtistResponse, artists);
  }
}
