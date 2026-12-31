import { Module } from "@nestjs/common";
import { PostsController } from "./posts.controller";
import { PostsService } from "./providers/posts.service";
import { UsersModule } from "../users/users.module";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Post } from "./entities/post.entity";
import { MetaOption } from "../meta-options/entities/meta-options.entity";
import { TagsModule } from "../tags/tags.module";
import { PaginationModule } from "../common/pagination/pagination.module";
@Module({
    controllers:[PostsController],
    providers:[PostsService],
    imports:[UsersModule,TagsModule,TypeOrmModule.forFeature([Post,MetaOption]),PaginationModule]
})
export class PostsModule{}