import {  Injectable } from '@nestjs/common';
import { UserService } from '../../users/providers/user.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from '../entities/post.entity';
import { MetaOption } from '../../meta-options/entities/meta-options.entity';
import { CreatePostDto } from '../dtos/create-post.dto';
import { TagsService } from '../../tags/providers/tags.service';
import { patchPostDto } from '../dtos/patch-post.dto';

@Injectable()
export class PostsService {
    constructor(
      private readonly userService:UserService,
      /**
       * injecting post service
       */
      @InjectRepository(Post)
      private readonly postRepo:Repository<Post>,
      /**
       * injecting meta repo
       */
      @InjectRepository(MetaOption)
      private readonly metaOptionsRepo:Repository<MetaOption>,
       /**
       * injecting tag service
       */
      private readonly tagService:TagsService

    ){}

  
  public async create(createPostDto:CreatePostDto){
    let author=await this.userService.findOneById(createPostDto.authorId)
    let tags=await this.tagService.findMultipleTags(createPostDto.tags)
    let post=this.postRepo.create({...createPostDto,author:author ?? undefined,tags:tags});
    await this.postRepo.save(post)
  }
  public async findAll(userId: number) {
    let posts=await this.postRepo.find({
      relations:{
        metaOptions:true,
        // author:true,
        // tags:true
      }
    });
    return posts;
  }

  public async update(patchPostDto:patchPostDto){
    const tags = await this.tagService.findMultipleTags(patchPostDto.tags ?? []);

  const post = (await this.postRepo.findOneBy({
    id: patchPostDto.id,
  }))!;

  // Update post related properties
  post.title = patchPostDto.title ?? post.title;
  post.content = patchPostDto.content ?? post.content;
  post.status = patchPostDto.status ?? post.status;
  post.postType = patchPostDto.postType ?? post.postType;
  post.slug = patchPostDto.slug ?? post.slug;
  post.featuredImageUrl = patchPostDto.featuredImageUrl ?? post.featuredImageUrl;
  post.publishOn = patchPostDto.publishOn ?? post.publishOn;

  // Update the tags
  post.tags = tags;

  return await this.postRepo.save(post);
  }

  public async delete(id:number){
    await this.postRepo.delete(id)
    return {deleted:true,id}

  }
}
