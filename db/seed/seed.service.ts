import { faker } from '@faker-js/faker';
import { Injectable } from '@nestjs/common';
import * as argon from 'argon2';
import { Artist } from 'src/artist/artist.entity';
import { Playlist } from 'src/playlists/playlist.entity';
import { Song } from 'src/songs/song.entity';
import { UserRole } from 'src/users/dto';
import { User } from 'src/users/user.entity';
import { DataSource, EntityManager } from 'typeorm';

@Injectable()
export class SeedService {
  constructor(private readonly dataSource: DataSource) {}

  async run() {
    await this.dataSource.transaction(async (manager) => {
      console.log('🧹 Cleaning database...');
      await manager.query(`
  TRUNCATE TABLE playlists_songs, playlists, songs_artists, songs, artists, users RESTART IDENTITY CASCADE;
`);

      console.log('🌱 Seeding database...');

      console.log('Creating users...');
      const users = await this.seedUsers(manager);

      console.log('Creating artists...');
      const artists = await this.seedArtists(users, manager);

      console.log('Creating songs...');
      const songs = await this.seedSongs(artists, manager);

      console.log('Creating playlists...');
      await this.seedPlaylists(users, songs, manager);

      console.log('✅ Seeding complete!');
    });
  }

  private async seedUsers(manager: EntityManager): Promise<User[]> {
    const userRepository = manager.getRepository(User);

    const roles: UserRole[] = [
      ...Array(6).fill(UserRole.CUSTOMER),
      ...Array(3).fill(UserRole.ARTIST),
      ...Array(1).fill(UserRole.ADMIN),
    ];

    const shuffledRoles = faker.helpers.shuffle(roles);

    const users: User[] = await Promise.all(
      shuffledRoles.map(async (role) => {
        const passwordHash = await argon.hash('123456');

        return userRepository.create({
          firstName: faker.person.firstName(),
          middleName: faker.datatype.boolean()
            ? faker.person.middleName()
            : undefined,
          lastName: faker.person.lastName(),
          email: faker.internet.email(),
          password: passwordHash,
          role,
        });
      }),
    );

    await userRepository.save(users);
    return users;
  }

  private async seedArtists(
    users: User[],
    manager: EntityManager,
  ): Promise<Artist[]> {
    const artistRepository = manager.getRepository(Artist);

    const artists: Artist[] = [];
    const artistUsers = users.filter((u) => u.role === UserRole.ARTIST);
    for (const user of artistUsers) {
      const artist = artistRepository.create({ user });
      artists.push(artist);
    }
    await artistRepository.save(artists);
    return artists;
  }

  private async seedSongs(
    artists: Artist[],
    manager: EntityManager,
  ): Promise<Song[]> {
    const songRepository = manager.getRepository(Song);

    const songs: Song[] = [];

    for (let i = 0; i < 20; i++) {
      const randomArtist = faker.helpers.arrayElement(artists);
      const minutes = faker.number
        .int({ min: 2, max: 5 })
        .toString()
        .padStart(2, '0');
      const seconds = faker.number
        .int({ min: 0, max: 59 })
        .toString()
        .padStart(2, '0');

      songs.push(
        songRepository.create({
          title: faker.music.songName(),
          releasedDate: faker.date.past(),
          duration: `${minutes}:${seconds}`,
          lyrics: faker.lorem.sentences(3),
          artists: [randomArtist],
        }),
      );
    }

    await songRepository.save(songs);
    return songs;
  }

  private async seedPlaylists(
    users: User[],
    songs: Song[],
    manager: EntityManager,
  ): Promise<void> {
    const playlistRepository = manager.getRepository(Playlist);

    const playlists: Playlist[] = [];
    for (const user of users) {
      const playlist = playlistRepository.create({
        name: `${user.firstName}'s Favorites`,
        user,
        songs: faker.helpers.arrayElements(songs, 3),
      });
      playlists.push(playlist);
    }
    await playlistRepository.save(playlists);
  }
}
