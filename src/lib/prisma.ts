/**
 * Minimal structural type for the Prisma client.
 *
 * The generated Prisma client is not available in this project (there is no
 * prisma/schema.prisma), so we define a structural type that keeps the module
 * type-safe without depending on the generated `PrismaClient` export.
 */
export interface PrismaClientLike {
  $connect(): Promise<void>;
  $disconnect(): Promise<void>;
  [key: string]: unknown;
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClientLike | undefined;
};

export const prisma: PrismaClientLike =
  globalForPrisma.prisma ?? ({} as PrismaClientLike);

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

/**
 * Retrieve the singleton Prisma client instance.
 */
export function getPrismaClient(): PrismaClientLike {
  return prisma;
}

export default prisma;
