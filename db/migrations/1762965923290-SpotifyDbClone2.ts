import { MigrationInterface, QueryRunner } from "typeorm";

export class SpotifyDbClone21762965923290 implements MigrationInterface {
    name = 'SpotifyDbClone21762965923290'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "artists" ("id" SERIAL NOT NULL, "user_id" integer, CONSTRAINT "REL_b6ae1e521cfeccade55e889f3d" UNIQUE ("user_id"), CONSTRAINT "PK_09b823d4607d2675dc4ffa82261" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "songs" ("id" SERIAL NOT NULL, "title" character varying NOT NULL, "released_date" date NOT NULL DEFAULT NOW(), "duration" character varying NOT NULL DEFAULT '0:00', "lyrics" text, CONSTRAINT "PK_e504ce8ad2e291d3a1d8f1ea2f4" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "playlists" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "user_id" integer, CONSTRAINT "PK_a4597f4189a75d20507f3f7ef0d" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."users_role_enum" AS ENUM('ADMIN', 'CUSTOMER', 'ARTIST', 'API_KEY_USER')`);
        await queryRunner.query(`CREATE TABLE "users" ("id" SERIAL NOT NULL, "first_name" character varying NOT NULL, "middle_name" character varying, "last_name" character varying NOT NULL, "email" character varying NOT NULL, "password" character varying NOT NULL, "role" "public"."users_role_enum" NOT NULL DEFAULT 'CUSTOMER', "two_fa_secret" text, "is_two_factor_enabled" boolean NOT NULL DEFAULT false, "api_key" character varying, CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"), CONSTRAINT "UQ_16bfa631de67a4fafe7ce3f2fed" UNIQUE ("api_key"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "songs_artists" ("song_id" integer NOT NULL, "artist_id" integer NOT NULL, CONSTRAINT "PK_9b4d029117f1d65c40a3b8d4186" PRIMARY KEY ("song_id", "artist_id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_b544f123078980ad2768346ef1" ON "songs_artists" ("song_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_816ea61098ce366b8afb15b50f" ON "songs_artists" ("artist_id") `);
        await queryRunner.query(`CREATE TABLE "playlists_songs" ("playlists_id" integer NOT NULL, "songs_id" integer NOT NULL, CONSTRAINT "PK_441d0c5f11540cfdb72c1268c53" PRIMARY KEY ("playlists_id", "songs_id"))`);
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
        await queryRunner.query(`DROP TABLE "playlists_songs"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_816ea61098ce366b8afb15b50f"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_b544f123078980ad2768346ef1"`);
        await queryRunner.query(`DROP TABLE "songs_artists"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TYPE "public"."users_role_enum"`);
        await queryRunner.query(`DROP TABLE "playlists"`);
        await queryRunner.query(`DROP TABLE "songs"`);
        await queryRunner.query(`DROP TABLE "artists"`);
    }

}
