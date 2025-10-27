import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, HttpStatus, UseGuards, Req } from '@nestjs/common';
import { CasesService } from './cases.service';
import { CreateCaseDto } from './dto/create-case.dto';
import { ReadCaseDTO } from './dto/read-case.dto';
import { UpdateCaseDto } from './dto/update-case.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('cases')
export class CasesController {
  constructor(private readonly casesService: CasesService) {}
  
  @Post('createCase')
  @UseGuards(AuthGuard('azure-jwt'))
  async createCase(@Body() createCaseDto: any, @Req() req: any) {

    console.log('Auth header:', req.headers.authorization?.substring(0, 50) + '...');
    console.log('req.user:', req.user);
    try {
      const user = req.user
      const newCase = await this.casesService.create({
          ...createCaseDto,
          enteredBy: user.email
      });

      return {
        statusCode: HttpStatus.CREATED,
        message: 'Case created Successfully',
        data: newCase,
      }
    } catch(error) {
      console.log('Guard/Validation error:', {
        message: error.message,
        name: error.name,
        status: error.status || 401,
        stack: error.stack,
      });
      throw new HttpException('Failed to create case.', HttpStatus.BAD_REQUEST)
    }
  }

  @Get()
  findAll() {
    return this.casesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.casesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCaseDto: UpdateCaseDto) {
    return this.casesService.update(+id, updateCaseDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.casesService.remove(+id);
  }
}
