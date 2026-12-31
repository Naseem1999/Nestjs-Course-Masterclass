import {
  ConflictException,
  Injectable,
  RequestTimeoutException,
} from '@nestjs/common';
import { CreateUserDto } from '../dtos/create-user.dto';
import { User } from '../entities/user.entity';
import { DataSource } from 'typeorm';
import { CreateManyUsersDto } from '../dtos/create-many-user-dto';

@Injectable()
export class UserCreateManyProviderService {
  constructor(
    /**
     * injecting datasource
     */
    private readonly dataSource: DataSource,
  ) {}

  public async createMany(createManyUsersDto: CreateManyUsersDto) {
    let newusers: User[] = [];
    //create query runner instance
    const queryRunner = this.dataSource.createQueryRunner();
    //connect query runner to database

    try {
      await queryRunner.connect();
      //start transaction
      await queryRunner.startTransaction();
    } catch (error) {
      throw new RequestTimeoutException('Could not connect to the database');
    }
    try {
      for (let user of createManyUsersDto.users) {
        let newUser = queryRunner.manager.create(User, user);
        let result = await queryRunner.manager.save(newUser);
        newusers.push(result);
      }
      //if successfull commit
      await queryRunner.commitTransaction();
    } catch (error) {
      //if unsuccessful rollback
      await queryRunner.rollbackTransaction();
      throw new ConflictException('could not complete the transaction', {
        description: String(error),
      });
    } finally {
      try {
        await queryRunner.release();
      } catch (error) {
        throw new RequestTimeoutException('Could not release the connection', {
          description: String(error),
        });
      }
    }
    //if unsuccessful rollback
    //release connection
    console.log(newusers, 'newusers');
    return newusers;
  }
}
