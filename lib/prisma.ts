// lib/prisma.ts
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/app/generated/prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  (() => {
    const connectionUrl = new URL(process.env.DATABASE_URL!);
    connectionUrl.searchParams.set("uselibpqcompat", "true");
    return new PrismaClient({
      adapter: new PrismaPg({
        connectionString: connectionUrl.toString(),
        max: 1,
        connectionTimeoutMillis: 15_000,
      }),
      log: ["query", "error", "warn"],
    });
  })();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
