import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeedModule } from 'db/seed/seed.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ArtistModule } from './artist/artist.module';
import { AuthModule } from './auth/auth.module';
import { LoggerMiddleware } from './common/middleware/logger.middleware';
import { PlaylistsModule } from './playlists/playlists.module';
import { SecurityModule } from './security/security.module';
import { SongsController } from './songs/songs.controller';
import { SongsModule } from './songs/songs.module';
import { TwoFactorModule } from './two-factor/two-factor.module';
import { UsersModule } from './users/users.module';
import configuration from './config/app.config';
import { validate } from 'env.validation';
import { TypeOrmAsyncConfig } from './config/typeorm.config';


// const devConfig = {port: 3000};
// const prodConfig = {port: 8000};

@Module({
  imports: [
    ConfigModule.forRoot({ 
      envFilePath: `.env.${process.env.NODE_ENV || 'development'}`,
      isGlobal: true,
      load: [configuration],
      validate: validate
    }),
    TypeOrmModule.forRootAsync(TypeOrmAsyncConfig),
    SongsModule,
    PlaylistsModule,
    PlaylistsModule,
    UsersModule,
    AuthModule,
    ArtistModule,
    TwoFactorModule,
    SecurityModule,
    SeedModule
  ],
  controllers: [
    AppController,
    // ArtistController,
    // PlaylistsController,
    // UsersController
  ],
  providers: [
    AppService,
    // ArtistService,
    // UsersService
    // {provide:DevConfigService, useClass:DevConfigService},
    // {provide:'CONFIG', useFactory: () => {
    //   return process.env.NODE_ENV === 'dev' ? devConfig : prodConfig;
    // }}
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // consumer.apply(LoggerMiddleware).forRoutes('songs');
    // consumer.apply(LoggerMiddleware).forRoutes({path: 'songs', method: RequestMethod.POST});
    consumer.apply(LoggerMiddleware).forRoutes(SongsController);
  }
}
