import { IsString, IsBoolean, IsEmail } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreatePersonDto {
    @ApiProperty()
    @IsString()
    name: string;

    @ApiProperty()
    @IsEmail()
    email: string;

    @ApiProperty()
    @IsBoolean()
    isAdmin: boolean;

    @ApiProperty()
    @IsString()
    role: string;

    @ApiProperty()
    @IsBoolean()
    bridgeRecommendations: boolean;

    @ApiProperty()
    @IsBoolean()
    bridgeNotes: boolean;

    @ApiProperty()
    @IsBoolean()
    declineProsecution: boolean;

    @ApiProperty()
    @IsBoolean()
    felonyDowngrades: boolean;

    @ApiProperty()
    @IsBoolean()
    federalCharges: boolean;

    @ApiProperty()
    @IsBoolean()
    fourZeroThree: boolean;

    @ApiProperty()
    @IsBoolean()
    openerReport: boolean;

    @ApiProperty()
    @IsBoolean()
    pdm: boolean;

    @ApiProperty()
    @IsBoolean()
    pvHold: boolean;
}
