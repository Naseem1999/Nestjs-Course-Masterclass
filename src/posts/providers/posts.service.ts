import { Injectable } from '@nestjs/common';
import { UserService } from '../../users/providers/user.service';

@Injectable()
export class PostsService {
    constructor(private readonly userService:UserService){}
  public findAll(userId: string) {
    const user=this.userService.findOneById(userId)
    return [
      {
        user:user,
        title: 'Test Tile',
        content: 'Test Content',
      },
      {
        user:user,
        title: 'Test Tile ',
        content: 'Test Content 2',
      },
    ];
  }
}
