import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { getUserParamDto } from '../dtos/get-user-param-dto';
import { AuthService } from '../../auth/providers/auth.service';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from '../dtos/create-user.dto';

/**
 * class to connect to users table and performs bussiness operations
 */
@Injectable()
export class UserService {
  constructor(
    /**
     * injecting authservice
     */
    @Inject(forwardRef(() => AuthService))
    private readonly authService: AuthService,
    /**
     * injecting repository
     */
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}
  /**
   * creating a user in db
   */
  public async createUser(createUserDto: CreateUserDto) {
    const existingUser=await this.usersRepository.findOne({
        where:{email:createUserDto.email}
    })
    let  newuser=await this.usersRepository.create(createUserDto)
    newuser=await this.usersRepository.save(newuser);
    return newuser;
  }
  /**
   * the method to get all users from database
   */
  public findAll(
    getUserParamDto: getUserParamDto,
    limit?: number,
    page?: number,
  ) {
    const isAuth = this.authService.isAuth();
    console.log(isAuth);
    return [
      {
        firstName: 'john',
        email: 'john@doe.com',
      },
      {
        firstName: 'Alice',
        email: 'alice@doe.com',
      },
    ];
  }
  /**
   * find a single user using id
   */
  public findOneById(id: string) {
    return {
      id: 1221,
      firstName: 'Alice',
      email: 'alice@doe.com',
    };
  }
}
