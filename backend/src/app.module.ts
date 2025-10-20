import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { CasesService } from './cases/cases.service';
import { CasesModule } from './cases/cases.module';
import { ChargesModule } from './charges/charges.module';
import { PeopleModule } from './people/people.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    CasesModule, 
    ChargesModule, 
    PeopleModule],
  controllers: [AppController],
  providers: [
    AppService, 
    CasesService],
})
export class AppModule { }
