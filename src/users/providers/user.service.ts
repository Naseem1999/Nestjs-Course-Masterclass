import { forwardRef, Inject, Injectable } from "@nestjs/common";
import { getUserParamDto } from "../dtos/get-user-param-dto";
import { AuthService } from "../../auth/providers/auth.service";

/**
 * class to connect to users table and performs bussiness operations
 */
@Injectable()
export class UserService{
    constructor(
        @Inject(forwardRef(()=>AuthService))
        private readonly authService:AuthService
    ){}
/**
 * the method to get all users from database
 */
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
  /**
   * find a single user using id
   */
  public findOneById(id:string){
     return{
        id:1221,
        firstName:"Alice",
        email:"alice@doe.com"
     }
  }
}