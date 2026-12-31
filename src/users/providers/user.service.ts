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
  ) {}
  /**
   * creating a user in db
   */
  public async createUser(createUserDto: CreateUserDto) {
    let existingUser: any = undefined;

    try {
      // Check if user with email exists
      existingUser = await this.usersRepository.findOne({
        where: { email: createUserDto.email },
      });
    } catch (error) {
      // Might want to save these errors with more information in a log file or database
      // You don't need to send this sensitive information to user
      console.log(error);
      throw new RequestTimeoutException(
        'Unable to process your request at the moment please try later',
        {
          description: 'Error connecting to database',
        },
      );
    }

    /**
     * Handle exceptions if user exists later
     * */
    if (existingUser) {
      throw new BadRequestException(
        'The user already exists, please check your email',
      );
    }

    // Try to create a new user
    // - Handle Exceptions Later
    let newUser = this.usersRepository.create(createUserDto);

    try {
      newUser = await this.usersRepository.save(newUser);
    } catch (error) {
      throw new RequestTimeoutException(
        'Unable to process your request at the moment please try later',
        {
          description: 'Error connecting to database',
        },
      );
    }

    // Create the user
    return newUser;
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
}
