import { Body, Controller, Get, Headers, Ip, Param, ParseIntPipe, Post, Query, Req } from '@nestjs/common';

@Controller('users')
export class UserController {
   @Get('/:id/{:optional}')
  public getUsers(
    @Param('id', ParseIntPipe) id: number | undefined,
    @Param('optional') optional?: number | undefined,
    @Query('limit', ParseIntPipe) limit?: number,
  ) {
    console.log(typeof id);
    console.log(typeof limit);
    console.log(optional);
    if (optional) {
      return `ID is ${id} and optional parameter is ${optional}`;
    } else {
      return `ID is ${id} and no optional parameter`;
    }
  }
  @Post()
  public createUser(@Body('email') email:any,@Headers() headers:any,@Ip() ip:any) {
    console.log(email)
    console.log(headers)
    console.log(ip)
    return 'You sent a post request to users endpoints';
  }
}
