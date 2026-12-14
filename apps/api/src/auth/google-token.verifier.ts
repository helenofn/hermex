import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OAuth2Client, type TokenPayload } from 'google-auth-library';
import type { Env } from '../config/env.js';

@Injectable()
export class GoogleTokenVerifier {
  private readonly logger = new Logger(GoogleTokenVerifier.name);
  private readonly client = new OAuth2Client();
  private readonly audience: string;

  constructor(config: ConfigService<Env, true>) {
    this.audience = config.get('GOOGLE_CLIENT_ID', { infer: true });
  }

  /** Valida assinatura, emissor, expiração e audience do ID token. */
  async verify(idToken: string): Promise<TokenPayload> {
    try {
      const ticket = await this.client.verifyIdToken({
        idToken,
        audience: this.audience,
      });
      const payload = ticket.getPayload();
      if (payload) return payload;
    } catch (error) {
      // As mensagens da biblioteca podem conter o próprio token: só o tipo vai ao log.
      this.logger.warn(
        `ID token do Google recusado (${error instanceof Error ? error.name : 'erro'})`,
      );
    }
    throw new UnauthorizedException('Token do Google inválido');
  }
}
