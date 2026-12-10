import { Injectable } from '@nestjs/common';
import { version } from 'os';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hola Eidan Chico !';
  }

  getHealth(): any {
    return {
      service : 'resistence-api',
      autor : 'Eidan Chico',
      version : '0.0.1'
    };
  }
}

