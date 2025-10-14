import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class CreateChargeDto {
    @ApiProperty()
    @IsString()
    statute: string;

    @ApiProperty()
    @IsString()
    charge: string;
}
