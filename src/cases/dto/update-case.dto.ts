import { PartialType, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CreateCaseDto } from './create-case.dto';
import { IsString, IsDateString, IsBoolean, IsOptional, IsArray } from 'class-validator'

export class UpdateCaseDto extends PartialType(CreateCaseDto) {
    
}
