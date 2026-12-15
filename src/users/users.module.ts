import { forwardRef, Module } from '@nestjs/common';
import { UserController } from './users.controller';
import { UserService } from './providers/user.service';
import { AuthModule } from '../auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';

@Module({
    controllers:[UserController],
    providers:[UserService],
    exports:[UserService],
    imports:[forwardRef(()=>AuthModule),TypeOrmModule.forFeature([User]),
]
})
export class UsersModule {}
