import { forwardRef, Inject, Injectable } from "@nestjs/common";
import { getUserParamDto } from "../dtos/get-user-param-dto";
import { AuthService } from "../../auth/providers/auth.service";

@Injectable()
export class UserService{
    constructor(
        @Inject(forwardRef(()=>AuthService))
        private readonly authService:AuthService
    ){}
  public findAll(getUserParamDto:getUserParamDto,limit?:number,page?:number){
    const isAuth=this.authService.isAuth();
    console.log(isAuth)
    return [
        {
            firstName:"john",
            email:"john@doe.com",
        },
        {
            firstName:"Alice",
            email:"alice@doe.com",
        }
    ]
  }
  public findOneById(id:string){
     return{
        id:1221,
        firstName:"Alice",
        email:"alice@doe.com"
     }
  }
}