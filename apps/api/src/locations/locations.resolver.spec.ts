import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service.js';
import { LocationsResolver } from './locations.resolver.js';

describe('LocationsResolver', () => {
  let resolver: LocationsResolver;
  const findMany = vi.fn();

  beforeEach(async () => {
    findMany.mockReset();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LocationsResolver,
        { provide: PrismaService, useValue: { location: { findMany } } },
      ],
    }).compile();

    resolver = module.get<LocationsResolver>(LocationsResolver);
  });

  it('retorna os locais pedindo ao banco a ordem por nome', async () => {
    const locations = [
      { id: '1', name: 'A', address: 'Rua 1', city: 'São Paulo', state: 'SP' },
      { id: '2', name: 'B', address: 'Rua 2', city: 'Curitiba', state: 'PR' },
    ];
    findMany.mockResolvedValue(locations);

    await expect(resolver.locations()).resolves.toEqual(locations);
    expect(findMany).toHaveBeenCalledWith({ orderBy: { name: 'asc' } });
  });
});
