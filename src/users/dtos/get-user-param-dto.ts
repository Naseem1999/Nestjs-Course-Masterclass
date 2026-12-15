import { ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsInt, IsOptional } from "class-validator";

export class getUserParamDto{
    @ApiPropertyOptional({
        description:"get user with specific id",
        example:"122"
    })
    @IsOptional()
    @IsInt()
    @Type(()=>Number)
    id?:number;
}