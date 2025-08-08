import { Module } from '@nestjs/common';
import { MicrosoftController } from './microsoft.controller.js';

@Module({
  controllers: [MicrosoftController]
})
export class IntegrationsModule {}
