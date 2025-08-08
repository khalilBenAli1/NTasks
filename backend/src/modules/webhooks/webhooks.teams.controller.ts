import { Controller, Post, Req } from '@nestjs/common';

@Controller('webhooks/msteams')
export class MsTeamsWebhookController {
  @Post()
  async receive(@Req() req: any) {
    // TODO: verify signature if applicable, enqueue ingest job
    return { received: true };
  }
}
