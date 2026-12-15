import { Body, Controller, Get, Param, Patch, Post } from "@nestjs/common";
import { PostsService } from "./providers/posts.service";
import { CreatePostDto } from "./dtos/create-post.dto";
import { ApiOperation, ApiResponse } from "@nestjs/swagger";
import { patchPostDto } from "./dtos/patch-post.dto";

@Controller('posts')
export class PostsController{
    constructor(private readonly postService:PostsService){}

   @Get('{/:userId}')
   public getPosts(@Param('userId') userid:string){
        return this.postService.findAll(userid)
   } 
   @ApiOperation({summary:"Create a new blog post"})
   @ApiResponse({
     status:201,
     description:"you get a 201 response if your post is correct"
   })
   @Post()
   public createPost(@Body() createPostDto:CreatePostDto){
     console.log(createPostDto)
   }
    @ApiOperation({summary:"Update a particular blog post"})
   @ApiResponse({
     status:200,
     description:"you get a 200 response if  post is updated"
   })
   @Patch()
   public updatePost(@Body() patchPostsDto:patchPostDto){
    console.log(patchPostsDto)
   }
    
}  