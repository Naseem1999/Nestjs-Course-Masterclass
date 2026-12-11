import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { UserService } from '../../users/providers/user.service';

@Injectable()
export class AuthService {
  constructor(
    @Inject(forwardRef(()=>UserService))
    private readonly userService: UserService
) {}
  public login(email: string, password: string, id: string) {
    const user = this.userService.findOneById('1234');
    // login
    return 'SAMPLE_TOKEN';
  }

  public isAuth() {
    return true;
  }
}
