import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service.js';
import type { AuthPayload } from './auth-payload.model.js';
import { GoogleTokenVerifier } from './google-token.verifier.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly google: GoogleTokenVerifier,
    private readonly users: UsersService,
    private readonly jwt: JwtService,
  ) {}

  async loginWithGoogle(idToken: string): Promise<AuthPayload> {
    const claims = await this.google.verify(idToken);
    if (!claims.email || !claims.email_verified) {
      throw new UnauthorizedException('E-mail do Google não verificado');
    }

    const user = await this.users.upsertFromGoogle({
      googleId: claims.sub,
      email: claims.email.toLowerCase(),
      name: claims.name ?? claims.email,
      picture: claims.picture ?? null,
    });

    const accessToken = await this.jwt.signAsync({ sub: user.id });
    const { exp } = this.jwt.decode<{ exp: number }>(accessToken);
    return { accessToken, expiresAt: new Date(exp * 1000), user };
  }
}
