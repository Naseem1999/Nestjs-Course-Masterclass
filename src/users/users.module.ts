import { forwardRef, Module } from '@nestjs/common';
import { UserController } from './users.controller';
import { UserService } from './providers/user.service';
import { AuthModule } from '../auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { ConfigModule } from '@nestjs/config';
import { UserCreateManyProviderService } from './providers/user-create-many.provider.service';
import { CreateUserProvider } from './providers/create-user.provider';
import {  FindOneUserByEmailProvider } from './providers/find-one-user-by-email.provider';
import profileConfig from './config/profile.config';

@Module({
    controllers:[UserController],
    providers:[UserService, UserCreateManyProviderService, CreateUserProvider, FindOneUserByEmailProvider],
    exports:[UserService],
    imports:[forwardRef(()=>AuthModule),TypeOrmModule.forFeature([User]),ConfigModule.forFeature(profileConfig),
]
})
export class UsersModule {}
