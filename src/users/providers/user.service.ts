import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { getUserParamDto } from '../dtos/get-user-param-dto';
import { AuthService } from '../../auth/providers/auth.service';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from '../dtos/create-user.dto';
import { ConfigService } from '@nestjs/config';
import profileConfig from '../config/profile.config';
import type { ConfigType } from '@nestjs/config';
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
    /**
     * injecting config
     */
    @Inject(profileConfig.KEY)
    private readonly profileConfiguration:ConfigType<typeof profileConfig>,
     /**
     * injecting config service
     */
    private readonly configService:ConfigService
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
    // const enviroment=this.configService.get<string>('S3_BUCKET');
    // console.log(enviroment)
    console.log(this.profileConfiguration.apiKey)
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
  public findOneById(id: number) {
    return this.usersRepository.findOneBy({id})
  }
}
