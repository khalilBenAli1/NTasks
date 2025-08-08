import { Module } from '@nestjs/common';
import { MsTeamsWebhookController } from './webhooks.teams.controller.js';

@Module({
  controllers: [MsTeamsWebhookController]
})
export class WebhooksModule {}
