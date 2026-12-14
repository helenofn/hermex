import { Query, Resolver } from '@nestjs/graphql';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { User } from './user.model.js';

@Resolver(() => User)
export class UsersResolver {
  @Query(() => User, { description: 'Usuário autenticado' })
  me(@CurrentUser() user: User): User {
    return user;
  }
}
