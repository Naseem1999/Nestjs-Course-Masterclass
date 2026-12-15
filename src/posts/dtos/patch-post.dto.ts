import { CreatePostDto } from "./create-post.dto";
import { ApiProperty, PartialType } from "@nestjs/swagger";
import { IsInt, IsNotEmpty } from "class-validator";

export class patchPostDto extends PartialType(CreatePostDto){
    @ApiProperty({description:"THe id of the post that need to be updated"})
    @IsInt()
    @IsNotEmpty()
    id!:number;
}