import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsDateString, IsBoolean, IsOptional, IsArray, IsEmail } from 'class-validator'

export class CreateCaseDto {
    @ApiProperty()
    @IsEmail()
    enteredBy: string;
    
    @ApiProperty()
    @IsString()
    courtCaseNumber: string;

    @ApiProperty()
    @IsString()
    defendantName: string;

    @ApiPropertyOptional()
    @IsDateString()
    @IsOptional()
    defendantDob?: string;

    @ApiProperty()
    @IsString()
    primaryCharge: string;

    @ApiPropertyOptional()
    @IsDateString()
    @IsOptional()
    arrestDate?: string;

    @ApiPropertyOptional()
    @IsDateString()
    @IsOptional()
    incidentDate?: string;

    @ApiPropertyOptional()
    @IsString()
    @IsOptional()
    incidentLocation?: string;

    @ApiPropertyOptional()
    @IsString()
    @IsOptional()
    agency?: string;

    @ApiPropertyOptional()
    @IsString()
    @IsOptional()
    leaNumber?: string;

    @ApiPropertyOptional()
    @IsString()
    @IsOptional()
    agent?: string;

    @ApiPropertyOptional()
    @IsBoolean()
    @IsOptional()
    familyViolence: boolean;

    @ApiPropertyOptional()
    @IsBoolean()
    @IsOptional()
    felonyWarrant: boolean;

    
}
