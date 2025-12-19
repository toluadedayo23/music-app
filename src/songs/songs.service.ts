import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { Artist } from 'src/artist/artist.entity';
import { validateLimit, validatePage } from 'src/common/helper/utility';
import { PageResponse } from 'src/common/page';
import { User } from 'src/users/user.entity';
import { In, Repository } from 'typeorm';
import { CreateSongDto, SongResponse } from './dto';
import { Song } from './song.entity';

@Injectable()
export class SongsService {
  constructor(
    @InjectRepository(Song)
    private songRepo: Repository<Song>,

    @InjectRepository(Artist)
    private artistRepo: Repository<Artist>
  ) {}

  async create(dto: CreateSongDto): Promise<SongResponse> {
    const artists = await this.findArtistsByIds(dto.artists);

    const artistIds = artists.map((artist) => artist.id);

    const isSongExistsByTitleAndArtist = await this.songRepo
      .createQueryBuilder('song')
      .select('song.id')
      .innerJoin('song.artists', 'artist')
      .where('song.title = :title', { title: dto.title })
      .groupBy('song.id')
      .having(
        `
      COUNT(DISTINCT artist.id) = :artistCount
      AND COUNT(DISTINCT CASE WHEN artist.id IN (:...artistIds) THEN artist.id END) = :artistCount
    `,
        { artistIds, artistCount: artistIds.length },
      )
      .getRawOne();

    if (isSongExistsByTitleAndArtist) {
      throw new ConflictException('This song by the artist(s) already exist');
    }

    const song = plainToInstance(Song, {
      ...dto,
      artists: artists,
    });

    const saved = await this.songRepo.save(song);
    saved.artists = artists;

    return plainToInstance(SongResponse, saved);
  }

  async findAll(): Promise<SongResponse[]> {
    const songs: Song[] = await this.songRepo.find({
      relations: ['artists', 'artists.user'],
    });

    return plainToInstance(SongResponse, songs);
  }

  async findOne(id: number): Promise<SongResponse> {
    const song: Song = await this.findSongById(id);

    return plainToInstance(SongResponse, song);
  }

  async remove(user: User,id: number): Promise<void> {

    const song: Song | null = await this.findBySongAndArtist(id, user.id);

    if (!song) {
      throw new NotFoundException(
        'Song not found or you are not authorized to update this song',
      );
    }


    this.songRepo.delete(song.id);
  }

  async update(user: User, id: number, request: Partial<CreateSongDto>) {

    console.log("User trying to update song: ", user);

    const song: Song | null = await this.findBySongAndArtist(id, user.id);

    if (!song) {
      throw new NotFoundException(
        'Song not found or you are not authorized to update this song',
      );
    }

    console.log(request);

    if ('artists' in request) {
      if (request.artists && request.artists.length > 0) {
        const artists = await this.findArtistsByIds(request.artists);

        if (artists.length > 0) {
          song.artists = artists;
        }
      }
    }

    const { artists, ...others } = request;

    const cleanUpdates = Object.entries(others).reduce((acc, [key, val]) => {
      if (val !== null && val !== undefined) {
        acc[key] = val;
      }
      return acc;
    }, {});

    Object.assign(song, cleanUpdates);

    const saved = await this.songRepo.save(song);
    saved.artists = song.artists;
    return plainToInstance(SongResponse, saved);
  }

  private async findBySongAndArtist(
    songId: number,
    userId: number,
  ): Promise<Song | null> {

    const artist = await this.artistRepo.findOne({
      where: {
        user: {
          id: userId,
        },
      },
    });

    if (!artist) {
      return null;
    }

    console.log("Artist found: ", artist);

    const artistId = artist.id;

    return this.songRepo
      .createQueryBuilder('song')
      .innerJoinAndSelect('song.artists', 'artist')
      .where('song.id = :songId', { songId })
      .andWhere('artist.id = :artistId', { artistId})
      .getOne();
  }

  async paginate(
    page: number,
    limit: number,
  ): Promise<PageResponse<SongResponse>> {
    const queryBuilder = this.songRepo
      .createQueryBuilder('song')
      .leftJoinAndSelect('song.artists', 'artist')
      .leftJoinAndSelect('artist.user', 'user')
      .orderBy('song.releasedDate', 'DESC');

    page = validatePage(page);
    limit = validateLimit(limit);

    const [items, totalItems] = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    const totalPages = Math.ceil(totalItems / limit);

    const meta = {
      totalItems,
      totalPages,
      currentPage: page,
    };

    const songResponses = plainToInstance(SongResponse, items);

    // return new Pagination<SongResponse>(
    //   plainToInstance(SongResponse, paginatedResult.items),
    //   paginatedResult.meta, paginatedResult.links
    // );
    return new PageResponse<SongResponse>(songResponses, meta);
  }

  private async findArtistsByIds(ids: number[]): Promise<Artist[]> {
    const artists = await this.artistRepo.find({
      where: { id: In(ids) },
    });

    if (artists.length === 0) {
      throw new NotFoundException('Artist(s) not found');
    }

    return artists;
  }

  private async findSongById(id: number): Promise<Song> {
    const song: Song | null = await this.songRepo.findOneBy({ id: id });

    if (!song) {
      throw new NotFoundException('Song does not exist');
    }

    return song;
  }
}
