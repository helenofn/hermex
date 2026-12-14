import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';

/** Libera uma operação do GqlAuthGuard, que vale para toda a API. */
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
