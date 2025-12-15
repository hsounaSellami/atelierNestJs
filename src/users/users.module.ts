import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './User';
import { AdminUserController } from './admin-user/admin-user.controller';
import { ClientUserController } from './client-user/client-user.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]) // ✅ TRÈS IMPORTANT
  ],
  controllers: [UsersController, AdminUserController, ClientUserController],
  providers: [UsersService]
})
export class UsersModule {}
