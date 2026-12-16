import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { PostsModule } from './posts/posts.module';
import { AuthModule } from './auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/entities/user.entity';
import { TagsModule } from './tags/tags.module';
import { MetaOptionsModule } from './meta-options/meta-options.module';

@Module({
  imports: [
    UsersModule,
    PostsModule,
    AuthModule,
    TypeOrmModule.forRootAsync({
      imports: [],
      inject: [],
      useFactory: () => ({
        type: 'postgres',
        // entities: [User],
        autoLoadEntities:true,
        synchronize: true,
        port: 5432,
        username: 'postgres',
        password: 'postgress',
        host: 'localhost',
        database: 'Blog-Post',
      }),
    }),
    TagsModule,
    MetaOptionsModule,
    // TypeOrmModule.forRoot({
    //   type:"postgres",
    //   entities:[],
    //   synchronize:true,
    //   port:5432,
    //   username:'postgres',
    //   password:'postgress',
    //   host:'localhost',
    //   database:"Blog-Post"
    // })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
