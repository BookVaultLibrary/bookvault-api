import {
  Injectable,
  OnModuleInit,
  OnModuleDestroy,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  public prismaClient!: PrismaClient;

  async onModuleInit() {
    const databaseUrl = process.env.DATABASE_URL;

    if (!databaseUrl) {
      throw new InternalServerErrorException(
        'A variável de ambiente DATABASE_URL não foi encontrada. Verifique seu arquivo .env!',
      );
    }

    const adapter = new PrismaBetterSqlite3({
      url: databaseUrl,
    });

    this.prismaClient = new PrismaClient({
      adapter,
      log: ['error', 'warn'],
    });

    await this.prismaClient.$connect();
  }

  async onModuleDestroy() {
    if (this.prismaClient) {
      await this.prismaClient.$disconnect();
    }
  }
}
