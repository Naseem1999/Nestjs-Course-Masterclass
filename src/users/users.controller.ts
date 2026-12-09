import { Body, Controller, DefaultValuePipe, Get, Headers, Ip, Param, ParseIntPipe, Patch, Post, Query, Req, ValidationPipe } from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dto';
import { getUserParamDto } from './dtos/get-user-param-dto';
import { PatchUserDto } from './dtos/patch-user.dto';

@Controller('users')
export class UserController {
   @Get('{/:id}')
  public getUsers(
    // @Param('id', new ParseIntPipe({optional:true})) id: number | undefined,
    @Param() getUserParamDto :getUserParamDto,
    @Query('limit',new DefaultValuePipe(10), ParseIntPipe) limit?: number,
    @Query('page',new DefaultValuePipe(1), ParseIntPipe) page?: number,
  ) {
    // console.log(limit)
    // console.log(page)
    console.log(getUserParamDto)
    return "You sent a get request to users"
  }
  @Post()
  public createUser(@Body() createUserDto:CreateUserDto,@Headers() headers:any,@Ip() ip:any) {
    console.log(createUserDto)
    console.log(typeof createUserDto)
    console.log( createUserDto instanceof CreateUserDto)
    return 'You sent a post request to users endpoints';
  }
  @Patch()
  public patchUser(@Body() patchUserDto:PatchUserDto){
     return patchUserDto;
  }
}
