import { Controller, Get, UseInterceptors } from '@nestjs/common';
import { UsersService } from '../users.service';
import { UserFilterInterceptor } from '../UserFilterInterceptor';

@UseInterceptors(UserFilterInterceptor)
@Controller('admin/users')
export class AdminUserController {
constructor(private userService: UsersService) {}
@Get()
findAll() {
return this.userService.findAll();
}
}