import {  Injectable } from '@nestjs/common';
import { UserService } from '../../users/providers/user.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from '../entities/post.entity';
import { MetaOption } from '../../meta-options/entities/meta-options.entity';
import { CreatePostDto } from '../dtos/create-post.dto';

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

    ){}

  
  public async create(createPostDto:CreatePostDto){

    let post=this.postRepo.create(createPostDto);
    await this.postRepo.save(post)
  }
  public async findAll(userId: string) {
    const user=this.userService.findOneById(userId)
    let posts=await this.postRepo.find({
      relations:{
        metaOptions:true
      }
    });
    return posts;
  }

  public async delete(id:number){
    // let post=await this.postRepo.findOneBy({id});

    // await this.postRepo.delete(id);
    // if(post?.metaOptions)
    //             await this.metaOptionsRepo.delete(post.metaOptions.id)

    // let inverPost=await this.metaOptionsRepo.find({
    //   where:{id:post?.metaOptions?.id},
    //   relations:{post:true}
    // })

    // console.log(inverPost);
    // return {deleted:true,id}

    await this.postRepo.delete(id)
    return {deleted:true,id}

  }
}
