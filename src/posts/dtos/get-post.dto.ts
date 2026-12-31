import { IntersectionType } from "@nestjs/mapped-types";
import { IsDate, IsOptional } from "class-validator";
import { PaginationQueryDto } from "../../common/pagination/dtos/pagination-query";

 class GetPostBaseDto{
    @IsDate()
    @IsOptional()
    startDate:Date;

    @IsDate()
    @IsOptional()
    endDate:Date;
}
export class GetPostsDto extends IntersectionType(GetPostBaseDto,PaginationQueryDto){}