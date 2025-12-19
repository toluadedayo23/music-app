import { MigrationInterface, QueryRunner } from "typeorm";

export class Test1760003308204 implements MigrationInterface {
  name = 'Test1760003308204';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // --- USERS TABLE ---
    await queryRunner.query(`ALTER TABLE "users" RENAME COLUMN "firstName" TO "first_name"`);
    await queryRunner.query(`ALTER TABLE "users" RENAME COLUMN "middleName" TO "middle_name"`);
    await queryRunner.query(`ALTER TABLE "users" RENAME COLUMN "lastName" TO "last_name"`);
    await queryRunner.query(`ALTER TABLE "users" ALTER COLUMN "first_name" SET NOT NULL`);
    await queryRunner.query(`ALTER TABLE "users" ALTER COLUMN "last_name" SET NOT NULL`);

    // --- SONGS TABLE ---
    await queryRunner.query(`ALTER TABLE "songs" RENAME COLUMN "releasedDate" TO "released_date"`);
    await queryRunner.query(`ALTER TABLE "songs" ALTER COLUMN "released_date" SET DEFAULT NOW()`);
    await queryRunner.query(`ALTER TABLE "songs" ALTER COLUMN "released_date" SET NOT NULL`);

    // --- ARTISTS & PLAYLISTS RELATIONSHIP COLUMNS ---
    await queryRunner.query(`ALTER TABLE "artists" RENAME COLUMN "userId" TO "user_id"`);
    await queryRunner.query(`ALTER TABLE "playlists" RENAME COLUMN "userId" TO "user_id"`);

    // --- SONGS_ARTISTS JOIN TABLE ---
    // 1️⃣ Back up existing data
    await queryRunner.query(`
      CREATE TABLE "songs_artists_backup" AS
      SELECT * FROM "songs_artists";
    `);

    // 2️⃣ Drop constraints to allow rename/recreate
    await queryRunner.query(`ALTER TABLE "songs_artists" DROP CONSTRAINT IF EXISTS "PK_78eb64551964b78d544c2ac019b"`);
    await queryRunner.query(`ALTER TABLE "songs_artists" DROP CONSTRAINT IF EXISTS "FK_971d95bf6df45f2b07c317b6b34"`);
    await queryRunner.query(`ALTER TABLE "songs_artists" DROP CONSTRAINT IF EXISTS "FK_3f43a7e4032521e4edd2e7ecd29"`);

    // 3️⃣ Rename columns safely
    await queryRunner.query(`ALTER TABLE "songs_artists" RENAME COLUMN "songsId" TO "song_id"`);
    await queryRunner.query(`ALTER TABLE "songs_artists" RENAME COLUMN "artistsId" TO "artist_id"`);

    // 4️⃣ Reapply primary key
    await queryRunner.query(`ALTER TABLE "songs_artists" ADD CONSTRAINT "PK_songs_artists" PRIMARY KEY ("song_id", "artist_id")`);

    // 5️⃣ Restore relationships data (if rename didn't persist automatically)
    await queryRunner.query(`
      UPDATE "songs_artists" sa
      SET song_id = b."songsId",
          artist_id = b."artistsId"
      FROM "songs_artists_backup" b
      WHERE sa."song_id" IS NULL OR sa."artist_id" IS NULL;
    `);

    // 6️⃣ Drop backup table
    await queryRunner.query(`DROP TABLE "songs_artists_backup"`);

    // --- PLAYLISTS_SONGS JOIN TABLE ---
    await queryRunner.query(`
      CREATE TABLE "playlists_songs_backup" AS
      SELECT * FROM "playlists_songs";
    `);

    await queryRunner.query(`ALTER TABLE "playlists_songs" DROP CONSTRAINT IF EXISTS "PK_64bfa1f885a85f3ac8018058218"`);
    await queryRunner.query(`ALTER TABLE "playlists_songs" DROP CONSTRAINT IF EXISTS "FK_cc2754593bf1d1aacf7ac0bffed"`);
    await queryRunner.query(`ALTER TABLE "playlists_songs" DROP CONSTRAINT IF EXISTS "FK_29be0cff3806ae85428335c34fb"`);

    await queryRunner.query(`ALTER TABLE "playlists_songs" RENAME COLUMN "playlistsId" TO "playlist_id"`);
    await queryRunner.query(`ALTER TABLE "playlists_songs" RENAME COLUMN "songsId" TO "song_id"`);
    await queryRunner.query(`ALTER TABLE "playlists_songs" ADD CONSTRAINT "PK_playlists_songs" PRIMARY KEY ("playlist_id", "song_id")`);

    await queryRunner.query(`
      UPDATE "playlists_songs" ps
      SET playlist_id = b."playlistsId",
          song_id = b."songsId"
      FROM "playlists_songs_backup" b
      WHERE ps."playlist_id" IS NULL OR ps."song_id" IS NULL;
    `);

    await queryRunner.query(`DROP TABLE "playlists_songs_backup"`);

    // --- RECREATE FOREIGN KEYS ---
    await queryRunner.query(`ALTER TABLE "artists" ADD CONSTRAINT "FK_artists_user" FOREIGN KEY ("user_id") REFERENCES "users"("id")`);
    await queryRunner.query(`ALTER TABLE "playlists" ADD CONSTRAINT "FK_playlists_user" FOREIGN KEY ("user_id") REFERENCES "users"("id")`);
    await queryRunner.query(`ALTER TABLE "songs_artists" ADD CONSTRAINT "FK_songs_artists_song" FOREIGN KEY ("song_id") REFERENCES "songs"("id") ON DELETE CASCADE`);
    await queryRunner.query(`ALTER TABLE "songs_artists" ADD CONSTRAINT "FK_songs_artists_artist" FOREIGN KEY ("artist_id") REFERENCES "artists"("id") ON DELETE CASCADE`);
    await queryRunner.query(`ALTER TABLE "playlists_songs" ADD CONSTRAINT "FK_playlists_songs_playlist" FOREIGN KEY ("playlist_id") REFERENCES "playlists"("id") ON DELETE CASCADE`);
    await queryRunner.query(`ALTER TABLE "playlists_songs" ADD CONSTRAINT "FK_playlists_songs_song" FOREIGN KEY ("song_id") REFERENCES "songs"("id") ON DELETE CASCADE`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "songs_artists" DROP CONSTRAINT "FK_songs_artists_artist"`);
    await queryRunner.query(`ALTER TABLE "songs_artists" DROP CONSTRAINT "FK_songs_artists_song"`);
    await queryRunner.query(`ALTER TABLE "playlists_songs" DROP CONSTRAINT "FK_playlists_songs_playlist"`);
    await queryRunner.query(`ALTER TABLE "playlists_songs" DROP CONSTRAINT "FK_playlists_songs_song"`);
    await queryRunner.query(`ALTER TABLE "artists" DROP CONSTRAINT "FK_artists_user"`);
    await queryRunner.query(`ALTER TABLE "playlists" DROP CONSTRAINT "FK_playlists_user"`);

    await queryRunner.query(`ALTER TABLE "songs_artists" RENAME COLUMN "song_id" TO "songsId"`);
    await queryRunner.query(`ALTER TABLE "songs_artists" RENAME COLUMN "artist_id" TO "artistsId"`);
    await queryRunner.query(`ALTER TABLE "playlists_songs" RENAME COLUMN "playlist_id" TO "playlistsId"`);
    await queryRunner.query(`ALTER TABLE "playlists_songs" RENAME COLUMN "song_id" TO "songsId"`);

    await queryRunner.query(`ALTER TABLE "artists" RENAME COLUMN "user_id" TO "userId"`);
    await queryRunner.query(`ALTER TABLE "playlists" RENAME COLUMN "user_id" TO "userId"`);
    await queryRunner.query(`ALTER TABLE "songs" RENAME COLUMN "released_date" TO "releasedDate"`);
    await queryRunner.query(`ALTER TABLE "users" RENAME COLUMN "first_name" TO "firstName"`);
    await queryRunner.query(`ALTER TABLE "users" RENAME COLUMN "middle_name" TO "middleName"`);
    await queryRunner.query(`ALTER TABLE "users" RENAME COLUMN "last_name" TO "lastName"`);
  }
}
