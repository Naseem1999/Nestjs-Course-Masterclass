import {
  IsArray,
  IsEnum,
  IsISO8601,
  IsJSON,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Matches,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { postType } from '../enums/postType.enum';
import { postStatus } from '../enums/postStatus.enum';
import { CreatePostMetaOptionDto } from './create-post-metaOptions.dto';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePostDto {
  @IsString()
  @MinLength(4)
  @IsNotEmpty()
  @ApiProperty({description:"this is the title for the blog post" ,example:'This is a title'})
  title!: string;

  @IsEnum(postType)
  @IsNotEmpty()
  @ApiProperty({enum:postType,description:"Possible values, 'Post' ,'page','story','series'"})
  postType!: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message:
      'A slug should be all small letters and uses only "-" and without spaces. For example "my-url"',
  })
  @ApiProperty({description:"for-example -'my-url'",example:"my-blog-spot"})
  slug!: string;

  @IsEnum(postStatus)
  @IsNotEmpty()
  @ApiProperty({enum:postStatus,description:"possible values 'draft','schedules','review','published'"})
  status!: postStatus;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({description:"this is the content of post",example:"The post content"})
  content!: string;

  @IsOptional()
  @IsJSON()
  @ApiPropertyOptional({description:"Serialize your json object else a validation error will be thrown",example:"{\r\n \"@context\": \"https:\/\/schema.org\",\r\n \"@type\": \"Person\"\r\n }"})
  schema!: string;

  @IsOptional()
  @IsUrl()
  @ApiPropertyOptional({description:"Feature image of your blog post",example:"http://localhost.com/images/image1.jpg"})
  featuredImageUrl!: string;

  @IsISO8601()
  @IsOptional()
  @ApiPropertyOptional({description:"The date on which the blog post is published",example:"2024-03-16T07:46:32+0000"})
  publishOn!: Date;

  @IsArray()
  @IsOptional()
  @IsString({ each: true })
  @MinLength(3, { each: true })
  @ApiPropertyOptional({description:"Array of tags passed as string values",example:["nestjs", "typescript"]})
  tags!: string[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreatePostMetaOptionDto)
  @ApiPropertyOptional({
    type:"array",
    required:false,
    items:{type:'object',
        properties:{
        key:{type:'string',description:"The key can be any string identifier for your meta option",example:"sidebarEnabled"},
        value:{type:'any',description:"Any value you want to save the key",example:true}
    },
}
  })
  metaOptions!: CreatePostMetaOptionDto[];
}