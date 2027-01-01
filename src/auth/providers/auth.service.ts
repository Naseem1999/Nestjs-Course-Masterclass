import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { UserService } from '../../users/providers/user.service';
import { SignInDto } from '../dtos/signin.dto';
import { SignProvider } from './sign.provider';

@Injectable()
export class AuthService {
  constructor(
    @Inject(forwardRef(()=>UserService))
    private readonly userService: UserService,

    private readonly signInProvider:SignProvider
) {}
  public async signIn(signInDto:SignInDto) {
    return await this.signInProvider.signIn(signInDto)
  }

  public isAuth() {
    return true;
  }
}
