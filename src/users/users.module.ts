import { forwardRef, Module } from '@nestjs/common';
import { UserController } from './users.controller';
import { UserService } from './providers/user.service';
import { AuthModule } from '../auth/auth.module';

@Module({
    controllers:[UserController],
    providers:[UserService],
    exports:[UserService],
    imports:[forwardRef(()=>AuthModule)]
})
export class UsersModule {}
