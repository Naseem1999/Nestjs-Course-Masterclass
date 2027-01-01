import { BadRequestException, forwardRef, Inject, Injectable, RequestTimeoutException } from '@nestjs/common';
import { CreateUserDto } from '../dtos/create-user.dto';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { HashingProvider } from '../../auth/providers/hashing.provider';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class CreateUserProvider {

    constructor(
        @InjectRepository(User)
        private readonly usersRepository:Repository<User>,
        /**
         * injecting hashingProvider
         */
        @Inject(forwardRef(()=>HashingProvider))
        private readonly hashingProvider:HashingProvider
    ){}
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
        let newUser = this.usersRepository.create({
            ...createUserDto,
            password:await this.hashingProvider.hashpassword(createUserDto.password)
        });
    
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
}
