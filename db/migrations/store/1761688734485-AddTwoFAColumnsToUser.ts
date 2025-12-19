import { MigrationInterface, QueryRunner } from "typeorm";

export class AddTwoFAColumnsToUser1761688734485 implements MigrationInterface {
    name = 'AddTwoFAColumnsToUser1761688734485'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "artists" DROP CONSTRAINT "FK_f7bd9114dc2849a90d39512911b"`);
        await queryRunner.query(`ALTER TABLE "artists" DROP CONSTRAINT "FK_artists_user"`);
        await queryRunner.query(`ALTER TABLE "playlists" DROP CONSTRAINT "FK_708a919e9aa49019000d9e9b68e"`);
        await queryRunner.query(`ALTER TABLE "playlists" DROP CONSTRAINT "FK_playlists_user"`);
        await queryRunner.query(`ALTER TABLE "songs_artists" DROP CONSTRAINT "FK_songs_artists_song"`);
        await queryRunner.query(`ALTER TABLE "songs_artists" DROP CONSTRAINT "FK_songs_artists_artist"`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" DROP CONSTRAINT "FK_playlists_songs_playlist"`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" DROP CONSTRAINT "FK_playlists_songs_song"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_cc2754593bf1d1aacf7ac0bffe"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_29be0cff3806ae85428335c34f"`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" DROP CONSTRAINT "PK_playlists_songs"`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" ADD CONSTRAINT "PK_playlists_songs" PRIMARY KEY ("song_id")`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" DROP COLUMN "playlist_id"`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" DROP CONSTRAINT "PK_playlists_songs"`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" DROP COLUMN "song_id"`);
        await queryRunner.query(`ALTER TABLE "users" ADD "two_fa_secret" text`);
        await queryRunner.query(`ALTER TABLE "users" ADD "is_two_factor_enabled" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" ADD "playlists_id" integer NOT NULL`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" ADD CONSTRAINT "PK_d8b8ec211654e1a600b2d300b5a" PRIMARY KEY ("playlists_id")`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" ADD "songs_id" integer NOT NULL`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" DROP CONSTRAINT "PK_d8b8ec211654e1a600b2d300b5a"`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" ADD CONSTRAINT "PK_441d0c5f11540cfdb72c1268c53" PRIMARY KEY ("playlists_id", "songs_id")`);
        await queryRunner.query(`ALTER TABLE "songs" DROP COLUMN "duration"`);
        await queryRunner.query(`ALTER TABLE "songs" ADD "duration" character varying NOT NULL DEFAULT '0:00'`);
        await queryRunner.query(`CREATE INDEX "IDX_b544f123078980ad2768346ef1" ON "songs_artists" ("song_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_816ea61098ce366b8afb15b50f" ON "songs_artists" ("artist_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_d8b8ec211654e1a600b2d300b5" ON "playlists_songs" ("playlists_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_efea5fa2044a56d991bf9c1d3b" ON "playlists_songs" ("songs_id") `);
        await queryRunner.query(`ALTER TABLE "artists" ADD CONSTRAINT "FK_b6ae1e521cfeccade55e889f3d7" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "playlists" ADD CONSTRAINT "FK_a3ea169575c25e5c55494d7f382" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "songs_artists" ADD CONSTRAINT "FK_b544f123078980ad2768346ef1a" FOREIGN KEY ("song_id") REFERENCES "songs"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "songs_artists" ADD CONSTRAINT "FK_816ea61098ce366b8afb15b50f5" FOREIGN KEY ("artist_id") REFERENCES "artists"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" ADD CONSTRAINT "FK_d8b8ec211654e1a600b2d300b5a" FOREIGN KEY ("playlists_id") REFERENCES "playlists"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" ADD CONSTRAINT "FK_efea5fa2044a56d991bf9c1d3b9" FOREIGN KEY ("songs_id") REFERENCES "songs"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "playlists_songs" DROP CONSTRAINT "FK_efea5fa2044a56d991bf9c1d3b9"`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" DROP CONSTRAINT "FK_d8b8ec211654e1a600b2d300b5a"`);
        await queryRunner.query(`ALTER TABLE "songs_artists" DROP CONSTRAINT "FK_816ea61098ce366b8afb15b50f5"`);
        await queryRunner.query(`ALTER TABLE "songs_artists" DROP CONSTRAINT "FK_b544f123078980ad2768346ef1a"`);
        await queryRunner.query(`ALTER TABLE "playlists" DROP CONSTRAINT "FK_a3ea169575c25e5c55494d7f382"`);
        await queryRunner.query(`ALTER TABLE "artists" DROP CONSTRAINT "FK_b6ae1e521cfeccade55e889f3d7"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_efea5fa2044a56d991bf9c1d3b"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_d8b8ec211654e1a600b2d300b5"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_816ea61098ce366b8afb15b50f"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_b544f123078980ad2768346ef1"`);
        await queryRunner.query(`ALTER TABLE "songs" DROP COLUMN "duration"`);
        await queryRunner.query(`ALTER TABLE "songs" ADD "duration" TIME NOT NULL`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" DROP CONSTRAINT "PK_441d0c5f11540cfdb72c1268c53"`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" ADD CONSTRAINT "PK_d8b8ec211654e1a600b2d300b5a" PRIMARY KEY ("playlists_id")`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" DROP COLUMN "songs_id"`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" DROP CONSTRAINT "PK_d8b8ec211654e1a600b2d300b5a"`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" DROP COLUMN "playlists_id"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "is_two_factor_enabled"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "two_fa_secret"`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" ADD "song_id" integer NOT NULL`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" ADD CONSTRAINT "PK_playlists_songs" PRIMARY KEY ("song_id")`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" ADD "playlist_id" integer NOT NULL`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" DROP CONSTRAINT "PK_playlists_songs"`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" ADD CONSTRAINT "PK_playlists_songs" PRIMARY KEY ("playlist_id", "song_id")`);
        await queryRunner.query(`CREATE INDEX "IDX_29be0cff3806ae85428335c34f" ON "playlists_songs" ("song_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_cc2754593bf1d1aacf7ac0bffe" ON "playlists_songs" ("playlist_id") `);
        await queryRunner.query(`ALTER TABLE "playlists_songs" ADD CONSTRAINT "FK_playlists_songs_song" FOREIGN KEY ("song_id") REFERENCES "songs"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "playlists_songs" ADD CONSTRAINT "FK_playlists_songs_playlist" FOREIGN KEY ("playlist_id") REFERENCES "playlists"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "songs_artists" ADD CONSTRAINT "FK_songs_artists_artist" FOREIGN KEY ("artist_id") REFERENCES "artists"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "songs_artists" ADD CONSTRAINT "FK_songs_artists_song" FOREIGN KEY ("song_id") REFERENCES "songs"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "playlists" ADD CONSTRAINT "FK_playlists_user" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "playlists" ADD CONSTRAINT "FK_708a919e9aa49019000d9e9b68e" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "artists" ADD CONSTRAINT "FK_artists_user" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "artists" ADD CONSTRAINT "FK_f7bd9114dc2849a90d39512911b" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
