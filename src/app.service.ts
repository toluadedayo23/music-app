import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  constructor(
    // private devConfigService: DevConfigService,
    // @Inject('CONFIG') private config: {port: number}
  ) {}
  getHello(): string {
    // return `DB Host: ${this.devConfigService.getDbHost()}, DB Port: ${this.devConfigService.getDbPort()}, App Port: ${this.config.port}`;
    return "Hello World!";
  }
}
