/**
 * Prisma client placeholder.
 * This file exists to satisfy imports from feature code that may
 * eventually connect to a database. Currently a no-op.
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let prismaInstance: any = null;

export function getPrismaClient(): never {
  throw new Error(
    'Prisma client is not configured. Install @prisma/client and configure a database to use this feature.',
  );
}

export default { getPrismaClient };
