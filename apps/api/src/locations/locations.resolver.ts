import { Query, Resolver } from '@nestjs/graphql';
import { Public } from '../auth/public.decorator.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { Location } from './location.model.js';

@Resolver(() => Location)
export class LocationsResolver {
  constructor(private readonly prisma: PrismaService) {}

  // Pública: a busca da home mostra os locais antes do login.
  @Public()
  @Query(() => [Location], {
    description: 'Locais de retirada e devolução, em ordem alfabética',
  })
  locations(): Promise<Location[]> {
    return this.prisma.location.findMany({ orderBy: { name: 'asc' } });
  }
}
