import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { CasesService } from './cases/cases.service';
import { CasesModule } from './cases/cases.module';

@Module({
  imports: [PrismaModule, CasesModule],
  controllers: [AppController],
  providers: [AppService, CasesService],
})
export class AppModule {}
