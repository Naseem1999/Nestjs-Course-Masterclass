import { Body, Controller, DefaultValuePipe, Get, Headers, Ip, Param, ParseIntPipe, Post, Query, Req } from '@nestjs/common';

@Controller('users')
export class UserController {
   @Get('{/:id}')
  public getUsers(
    @Param('id', new ParseIntPipe({optional:true})) id: number | undefined,
    @Query('limit',new DefaultValuePipe(10), ParseIntPipe) limit?: number,
    @Query('page',new DefaultValuePipe(1), ParseIntPipe) page?: number,
  ) {
    console.log(limit)
    console.log(page)
    return "You sent a get request to users"
  }
  @Post()
  public createUser(@Body('email') email:any,@Headers() headers:any,@Ip() ip:any) {
    console.log(email)
    console.log(headers)
    console.log(ip)
    return 'You sent a post request to users endpoints';
  }
}
