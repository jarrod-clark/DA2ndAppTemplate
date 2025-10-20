import { Injectable } from '@nestjs/common';
import { CreateCaseDto } from './dto/create-case.dto';
import { UpdateCaseDto } from './dto/update-case.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { ReadCaseDTO } from './dto/read-case.dto';
import { Case, Prisma } from '../../generated/prisma'

@Injectable()
export class CasesService {
  constructor(private readonly prisma: PrismaService) {};

  async create(createCaseInput: Prisma.CaseCreateInput): Promise<Case> {
    console.log('Service:')
    console.log(createCaseInput)
    try {
      const newCase = await this.prisma.case.create({
        data: createCaseInput
      });
      return { ...newCase };
    } catch (error) {
      console.log('hit service error')
      console.log(error)
      throw error;
    }
  }

  findAll() {
    return this.prisma.case.findMany()
  }

  findOne(id: number) {
    return `This action returns a #${id} case`;
  }

  update(id: number, updateCaseDto: UpdateCaseDto) {
    return `This action updates a #${id} case`;
  }

  remove(id: number) {
    return `This action removes a #${id} case`;
  }
}
