import { Query, Resolver } from '@nestjs/graphql';
import { Public } from '../auth/public.decorator.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { Category } from './category.model.js';

@Resolver(() => Category)
export class CategoriesResolver {
  constructor(private readonly prisma: PrismaService) {}

  // Pública: a home mostra o filtro de categorias antes do login.
  @Public()
  @Query(() => [Category], {
    description: 'Categorias de veículos, em ordem alfabética',
  })
  categories(): Promise<Category[]> {
    return this.prisma.category.findMany({ orderBy: { name: 'asc' } });
  }
}
