import { BadRequestException, Injectable, RequestTimeoutException } from '@nestjs/common';
import { UserService } from '../../users/providers/user.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from '../entities/post.entity';
import { MetaOption } from '../../meta-options/entities/meta-options.entity';
import { CreatePostDto } from '../dtos/create-post.dto';
import { TagsService } from '../../tags/providers/tags.service';
import { patchPostDto } from '../dtos/patch-post.dto';
import { GetPostsDto } from '../dtos/get-post.dto';
import { PaginationProviderService } from '../../common/pagination/providers/pagination.provider.service';
import { Paginated } from '../../common/pagination/interfaces/paginated.interface';

@Injectable()
export class PostsService {
  constructor(
    private readonly userService: UserService,
    /**
     * injecting post service
     */
    @InjectRepository(Post)
    private readonly postRepo: Repository<Post>,
    /**
     * injecting meta repo
     */
    @InjectRepository(MetaOption)
    private readonly metaOptionsRepo: Repository<MetaOption>,
    /**
     * injecting tag service
     */
    private readonly tagService: TagsService,
    /**
     * injecting tag service
     */
    private readonly paginationProvider: PaginationProviderService,
  ) {}

  public async create(createPostDto: CreatePostDto) {
    let author = await this.userService.findOneById(createPostDto.authorId);
    let tags = await this.tagService.findMultipleTags(createPostDto.tags);
    let post = this.postRepo.create({
      ...createPostDto,
      author: author ?? undefined,
      tags: tags,
    });
    await this.postRepo.save(post);
  }
  public async findAll(postQuery:GetPostsDto,userId: number) :Promise<Paginated<Post>> {
    // let posts = await this.postRepo.find({
    //   skip:(postQuery.page-1)*postQuery.limit,
    //   take:postQuery.limit
    // });
    // return posts;
    return await this.paginationProvider.paginateQuery({limit:postQuery.limit,page:postQuery.page},this.postRepo)
  }

  public async update(patchPostDto: patchPostDto) {
    let post: any = undefined;
    let tags: any = undefined;
    try {
      tags = await this.tagService.findMultipleTags(patchPostDto.tags ?? []);
    } catch (error) {
      throw new RequestTimeoutException(
        'Unable to process your request at the moment please try later',
      );
    }

    if(!tags || tags.length!==patchPostDto.tags?.length){
        throw new BadRequestException('Please check your tags ids make sure they are correct')
    }
    
    try{

      post = (await this.postRepo.findOneBy({
        id: patchPostDto.id,
      }))!;
    }catch(error){
      throw new RequestTimeoutException("Unable to process your request at the moment please try later")
    }

    if(!post){
      throw new BadRequestException("The post Id does not exist")
    }

    // Update post related properties
    post.title = patchPostDto.title ?? post.title;
    post.content = patchPostDto.content ?? post.content;
    post.status = patchPostDto.status ?? post.status;
    post.postType = patchPostDto.postType ?? post.postType;
    post.slug = patchPostDto.slug ?? post.slug;
    post.featuredImageUrl =
      patchPostDto.featuredImageUrl ?? post.featuredImageUrl;
    post.publishOn = patchPostDto.publishOn ?? post.publishOn;

    // Update the tags
    post.tags = tags;
    try {
      
       await this.postRepo.save(post);
    } catch (error) {
            throw new RequestTimeoutException("Unable to process your request at the moment please try later")
    }

    return post;
  }

  public async delete(id: number) {
    await this.postRepo.delete(id);
    return { deleted: true, id };
  }
}
