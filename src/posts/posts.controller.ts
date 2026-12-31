import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { PostsService } from './providers/posts.service';
import { CreatePostDto } from './dtos/create-post.dto';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { patchPostDto } from './dtos/patch-post.dto';
import { GetPostsDto } from './dtos/get-post.dto';

@Controller('posts')
export class PostsController {
  constructor(private readonly postService: PostsService) {}

  @Get('{/:userId}')
  public getPosts(@Param('userId') userid: number,@Query() postQurey:GetPostsDto) {
    return this.postService.findAll(postQurey,userid);
  }
  @ApiOperation({ summary: 'Create a new blog post' })
  @ApiResponse({
    status: 201,
    description: 'you get a 201 response if your post is correct',
  })
  @Post()
  public createPost(@Body() createPostDto: CreatePostDto) {
    return this.postService.create(createPostDto)
  }
  @ApiOperation({ summary: 'Update a particular blog post' })
  @ApiResponse({
    status: 200,
    description: 'you get a 200 response if  post is updated',
  })
  @Patch()
  public updatePost(@Body() patchPostsDto: patchPostDto) {
    return this.postService.update(patchPostsDto)
  }

  @Delete()
  public deletePost(@Query('id',ParseIntPipe) id:number)  {
    return this.postService.delete(id);
  }
}
