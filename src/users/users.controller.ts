import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Headers,
  Ip,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
  ValidationPipe,
} from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dto';
import { getUserParamDto } from './dtos/get-user-param-dto';
import { PatchUserDto } from './dtos/patch-user.dto';
import { UserService } from './providers/user.service';
import { ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { CreateManyUsersDto } from './dtos/create-many-user-dto';

@Controller('users')
export class UserController {
  //dependency injection
  constructor(private readonly userService: UserService) {}
  @Get('{/:id}')
  @ApiOperation({ summary: 'Fetch a list of registered users on application' })
  @ApiQuery({
    name: 'limit',
    type: 'number',
    required: false,
    description: 'The number of entries returned per query',
    example: 10,
  })
  @ApiQuery({
    name: 'page',
    type: 'number',
    required: false,
    description:
      'The position of the page number that you want the API to return',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'user feched successfully based on query',
  })
  public getUsers(
    // @Param('id', new ParseIntPipe({optional:true})) id: number | undefined,
    @Param() getUserParamDto: getUserParamDto,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit?: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page?: number,
  ) {
    console.log(getUserParamDto);
    return this.userService.findAll(getUserParamDto, limit, page);
  }
  // @Post()
  // public createUser(
  //   @Body() createUserDto: CreateUserDto,
  //   @Headers() headers: any,
  //   @Ip() ip: any,
  // ) {
  //   console.log(createUserDto);
  //   console.log(typeof createUserDto);
  //   console.log(createUserDto instanceof CreateUserDto);
  //   return 'You sent a post request to users endpoints';
  // }
  @Post()
  public createUser(@Body() createUserDto: CreateUserDto) {
    return this.userService.createUser(createUserDto);
  }
  @Post('create-many')
  public createManyUsers(@Body() createManyUsersDto: CreateManyUsersDto) {
    return this.userService.createMany(createManyUsersDto);
  }
  @Patch()
  public patchUser(@Body() patchUserDto: PatchUserDto) {
    return patchUserDto;
  }
}
