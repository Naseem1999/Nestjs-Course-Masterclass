import {
  BadRequestException,
  forwardRef,
  HttpException,
  HttpStatus,
  Inject,
  Injectable,
  RequestTimeoutException,
} from '@nestjs/common';
import { getUserParamDto } from '../dtos/get-user-param-dto';
import { AuthService } from '../../auth/providers/auth.service';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { DataSource, Repository } from 'typeorm';
import { CreateUserDto } from '../dtos/create-user.dto';
import { ConfigService } from '@nestjs/config';
import profileConfig from '../config/profile.config';
import type { ConfigType } from '@nestjs/config';
import { UserCreateManyProviderService } from './user-create-many.provider.service';
import { CreateManyUsersDto } from '../dtos/create-many-user-dto';
import { CreateUserProvider } from './create-user.provider';
import { FindOneUserByEmailProvider } from './find-one-user-by-email.provider';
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
    private readonly profileConfiguration: ConfigType<typeof profileConfig>,
    /**
     * injecting config service
     */
    private readonly configService: ConfigService,
    /**
     * injecting datasource
     */
    private readonly dataSource: DataSource,
    /**
     * injecting datasource
     */
    private readonly userCreateManyProvider: UserCreateManyProviderService,
    /**
     * injecting datasource
     */
    private readonly createUserProvider: CreateUserProvider,
    /**
     * injecting findOneUserByEmailProvider
     */
    private readonly findOneUserByEmailProvider: FindOneUserByEmailProvider,
  ) {}
  /**
   * creating a user in db
   */
  public async createUser(createUserDto: CreateUserDto) {
    return await this.createUserProvider.createUser(createUserDto)
  }
  /**
   * the method to get all users from database
   */
  public findAll(
    getUserParamDto: getUserParamDto,
    limit?: number,
    page?: number,
  ) {
    throw new HttpException(
      {
        status: HttpStatus.MOVED_PERMANENTLY,
        error: 'The api endpoint does not exist',
        fileName: 'users.service.ts',
        lineNumber: 88,
      },
      HttpStatus.MOVED_PERMANENTLY,
      {
        cause: new Error(),
        description: 'Occured because the api endpoint permanently moved',
      },
    );
  }
  /**
   * find a single user using id
   */
  public async findOneById(id: number) {
    try {
      return await this.usersRepository.findOneBy({
        id,
      });
    } catch (e) {
      throw new RequestTimeoutException(
        'Unable to process your request at the moment please try later',
        {
          description: 'Error connecting to database',
        },
      );
    }
  }

  public async createMany(CreateManyUsersDto: CreateManyUsersDto) {
   return await this.userCreateManyProvider.createMany(CreateManyUsersDto);
  }
  public async findOneByEmail(email:string){
    return await this.findOneUserByEmailProvider.findOneByEmail(email)
  }
}
