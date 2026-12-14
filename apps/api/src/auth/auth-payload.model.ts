import { Field, ObjectType } from '@nestjs/graphql';
import { User } from '../users/user.model.js';

@ObjectType()
export class AuthPayload {
  @Field(() => String)
  accessToken: string;

  @Field(() => Date)
  expiresAt: Date;

  @Field(() => User)
  user: User;
}
