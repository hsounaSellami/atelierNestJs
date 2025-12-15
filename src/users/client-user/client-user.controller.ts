import { Controller, Get, UseInterceptors } from '@nestjs/common';
import { UserFilterInterceptor } from '../UserFilterInterceptor';
import { UsersService } from '../users.service';
 
@UseInterceptors(UserFilterInterceptor)
@Controller('client/users')
export class ClientUserController {
constructor(private userService: UsersService) {}
@Get()
findAll() {
return this.userService.findAll();
}
}