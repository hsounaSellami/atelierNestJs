import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  Headers,
  Patch,
} from '@nestjs/common';
import { CreateUserDto } from './CreateUserDto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private userService: UsersService) {}
  
  @Post('/create')
  createUser(@Body() body: any) {
    const { email, password,role,createdAt,updatedAt } = body;
    return this.userService.create(email, password,role,createdAt,updatedAt);
  }

  @Put('activate')
  activate(@Body() activateUserDto: { email: string; password: string }) {
    return this.userService.activateAccount(
      activateUserDto.email,
      activateUserDto.password,
    );
  }

  @Get('/find/:id')
  findUserById(@Param('id') id) {
    return this.userService.findOneById(id);
  }

  @Get('email/:email')
  findOneByEmail(@Param('email') email: string) {
    return this.userService.findOneByEmail(email);
  }

  @Get('active')
  findActive() {
    return this.userService.findActive();
  }

  @Get('role/:role')
  findByRole(@Param('role') role: string) {
    return this.userService.findUsersByRole(role);
  }

  @Get('findSortedUsers')
  findSortedUsers() {
    return this.userService.findSortedUsers();
  }

















  /*        users = [
 { id: 1, username: 'Mohamed', email: 'mohamed@esprit.tn', status: 'active' },
 { id: 2, username: 'Sarra', email: 'sarra@esprit.tn', status: 'inactive' },
{ id: 3, username: 'Ali', email: 'ali@esprit.tn', status: 'inactive' },
 { id: 4, username: 'Eya', email: 'eya@esprit.tn', status: 'active' },
 ];

   
@Get()
findAll(@Query('username') username: string) {
if (username) {
return this.users.filter(user => user.username === username);
}
return this.users;
}

@Get(':id')
findOne(@Param('id') id: number){
return this.users.find(user => user.id === Number(id));
}


@Post()
create(@Body() data, @Headers('authorization') authHeader: string) {
console.log('Authorization:', authHeader);
const newUser = { id: Date.now(), ...data };
this.users.push(newUser);
return newUser;
}


@Patch(':id')
update(@Param('id') id: number, @Body() data){
const user = this.users.find(user => user.id === Number(id));
if (user) {
user.username = data.username;
user.email = data.email;
user.status = data.status;
return user;
}
return null;
}

@Delete(':id')
remove(@Param('id') id: number){
const index = this.users.findIndex(user => user.id === Number(id));
if (index !== -1) {
return this.users.splice(index, 1)[0];
}
return null;
}

@Get('active/:status')
getActiveUsers(@Param('status') status: string){
return this.users.filter(user => user.status === status);
}


@Post("/create2")
create2(@Body() createUserDto: CreateUserDto, @Headers('authorization')
authHeader: string){
console.log('Authorization:', authHeader);
const newUser = { id: Date.now(), ...createUserDto };
this.users.push(newUser);
return newUser;
}


@Patch(':id')
update2(@Param('id') id: number, @Body() updateUserDto: CreateUserDto) {
const user = this.users.find(user => user.id === Number(id));
if (user) {
user.username = updateUserDto.username;
user.email = updateUserDto.email;
user.status = updateUserDto.status;
return user;
}
return null;
}*/
}
