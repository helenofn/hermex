import { Field, ID, ObjectType } from '@nestjs/graphql';

/** Usuário exposto no GraphQL. O `googleId` fica de fora de propósito. */
@ObjectType()
export class User {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  email: string;

  @Field(() => String)
  name: string;

  @Field(() => String, { nullable: true })
  picture: string | null;

  @Field(() => Date)
  createdAt: Date;
}
