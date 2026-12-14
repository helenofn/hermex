import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { AuthPayload } from './auth-payload.model.js';
import { AuthService } from './auth.service.js';
import { Public } from './public.decorator.js';

@Resolver()
export class AuthResolver {
  constructor(private readonly auth: AuthService) {}

  @Public()
  @Mutation(() => AuthPayload, {
    description: 'Troca um ID token do Google por um token da API',
  })
  loginWithGoogle(
    @Args('idToken', { type: () => String }) idToken: string,
  ): Promise<AuthPayload> {
    return this.auth.loginWithGoogle(idToken);
  }
}
