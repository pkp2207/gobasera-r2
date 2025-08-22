// src/app.controller.ts
import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  // Change the default route to be your health check
  @Get('/health')
  getHealth(): { status: string } {
    return { status: 'ok' };
  }
}