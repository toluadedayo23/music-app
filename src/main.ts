import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import 'reflect-metadata';
// import { ApiKeyGuard, RolesGuard } from './auth/guard';
import { Roles } from './security/decorator';
import { SeedService } from 'db/seed/seed.service';
import { ConfigService } from '@nestjs/config';
import { setupSwagger } from './config/swagger.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.useGlobalInterceptors(
    new ClassSerializerInterceptor(app.get(Reflector), {
      excludeExtraneousValues: true,
      exposeUnsetFields: false,
    }),
  );
// const seedService = app.get(SeedService);
// await seedService.run();
  // app.useGlobalGuards(
  //   app.get(ApiKeyGuard),
  //   app.get(RolesGuard),
  //   app.get(RolesGuard)
  // );

  const configService = app.get(ConfigService);
  const port = configService.get<number>('server.port');

  console.log(configService.get<string>('nodeEnv'));

  if(configService.get<string>('nodeEnv') !== 'production') {
    setupSwagger(app);
  }

  await app.listen(port!);

}
bootstrap();
