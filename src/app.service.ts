import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello hsouna!';
  }

  returnHello(name: string): string {
    return `Hello ${name}???`;
  }
}
