import { Controller, Get, Query, Res } from '@nestjs/common';
import { Response } from 'express';
import * as msal from '@azure/msal-node';

@Controller('integrations/microsoft')
export class MicrosoftController {
  private client = new msal.ConfidentialClientApplication({
    auth: {
      clientId: process.env.MS_CLIENT_ID!,
      clientSecret: process.env.MS_CLIENT_SECRET!,
      authority: `https://login.microsoftonline.com/${process.env.MS_TENANT_ID || 'common'}`
    }
  });

  @Get('auth')
  async auth(@Res() res: Response) {
    const url = await this.client.getAuthCodeUrl({
      scopes: (process.env.MS_SCOPES || '').split(' '),
      redirectUri: process.env.MS_REDIRECT_URI!
    });
    return res.redirect(url);
  }

  @Get('callback')
  async callback(@Query('code') code: string) {
    // TODO: exchange code → tokens, encrypt, store
    return { ok: true };
  }
}
