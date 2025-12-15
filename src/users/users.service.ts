import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './User';
import { ObjectId } from 'mongodb';
import { MongoRepository } from 'typeorm';
import { CreateUserDto } from './CreateUserDto';
import { UpdateUserDto } from './UpdateUserDto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: MongoRepository<User>,
  ) {}

  async create(email: string, password: string,role :string,createdAt:Date,updatedAt:Date): Promise<User> {
    try {
      const user = this.userRepository.create({
        email,
        password,
        active: false,
        role,
        createdAt,
        updatedAt,
      });
      await this.userRepository.save(user);
      return user;
    } catch (error) {
      console.error('Error during save operation:', error);
      throw new InternalServerErrorException('Failed to create the user');
    }
  }
  async findAll(): Promise<User[]> {
    try {
      const users = await this.userRepository.find();
      if (users.length === 0) {
        throw new NotFoundException('No users found');
      }
      return users;
    } catch (error) {
      console.error('Error during find operation:', error);
      throw new InternalServerErrorException('Failed to retrieve users');
    }
  }

  async findOneById(id: ObjectId): Promise<User> {
    try {
      const user = await this.userRepository.findOneBy({ id });
      if (!user) {
        throw new NotFoundException(`User with id ${id} not found`);
      }
      return user;
    } catch (error) {
      console.error('Error during find operation:', error);
      throw new InternalServerErrorException('Failed to retrieve the user');
    }
  }

  async findOneByEmail(email: string): Promise<User> {
    try {
      const user = await this.userRepository.findOneBy({ email });
      if (!user) {
        throw new NotFoundException(`User with email ${email} not found`);
      }
      return user;
    } catch (error) {
      console.error('Error during find operation:', error);
      throw new InternalServerErrorException('Failed to retrieve the user');
    }
  }

  async findActive(): Promise<User[]> {
    try {
      const users = await this.userRepository.find({ where: { active: true } });
      if (users.length === 0) {
        throw new NotFoundException('No active users found');
      }
      return users;
    } catch (error) {
      console.error('Error during find operation:', error);
      throw new InternalServerErrorException('Failed to retrieve active users');
    }
  }
  async update(id: ObjectId, attrs: Partial<User>): Promise<User> {
    try {
      const user = await this.findOneById(id);
      Object.assign(user, attrs);
      await this.userRepository.save(user);
      return user;
    } catch (error) {
      console.error('Error during update operation:', error);
      throw new InternalServerErrorException('Failed to update the user');
    }
  }
  async remove(id: ObjectId): Promise<void> {
    try {
      const user = await this.findOneById(id);
      if (!user) {
        throw new NotFoundException(`User with id ${id} not found`);
      }
      await this.userRepository.delete(id);
    } catch (error) {
      console.error('Error during remove operation:', error);
      throw new InternalServerErrorException('Failed to remove the user');
    }
  }

  async activateAccount(email: string, password: string): Promise<User> {
    try {
      const user = await this.findOneByEmail(email);
      if (user && user.password === password) {
        user.active = true;
        await this.userRepository.save(user);
        return user;
      }
      throw new NotFoundException('Invalid credentials');
    } catch (error) {
      console.error('Error during account activation:', error);
      throw new InternalServerErrorException('Failed to activate the account');
    }
  }

  async findUsersByRole(role: string) {
    return await this.userRepository.find({
      select:
        role === 'admin'
          ? ['id', 'email', 'role', 'createdAt', 'updatedAt']
          : ['id', 'email'],
    });
  }

  async findInactiveUsers() {
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    return await this.userRepository.find({
      where: { updatedAt: { $lt: sixMonthsAgo } },
    });
  }

  async findUsersByDomain(domain: string) {
    return await this.userRepository.find({
      where: { email: { $regex: `@${domain}$` } },
    });
  }

  async findRecentUsers() {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    return await this.userRepository.find({
      where: { createdAt: { $gte: sevenDaysAgo } },
    });
  }

  async countUsersByRole() {
    return await this.userRepository
      .aggregate([{ $group: { _id: '$role', count: { $sum: 1 } } }])
      .toArray();
  }

  async findUsersByDateRange(startDate: Date, endDate: Date) {
    return await this.userRepository.find({
      where: { createdAt: { $gte: startDate, $lte: endDate } },
    });
  }

  async findRecentUsersLimit(limit: number): Promise<User[]> {
    return await this.userRepository.find({
      order: { createdAt: 'DESC' },
      take: limit,
    });
  }

  async calculateAverageTimeBetweenCreateAndUpdate(): Promise<any> {
    const result = await this.userRepository
      .aggregate([
        {
          $project: {
            timeDiffInDays: {
              $divide: [
                { $subtract: ['$updatedAt', '$createdAt'] },
                1000 * 60 * 60 * 24,
              ],
            },
          },
        },
        { $group: { _id: null, averageDays: { $avg: '$timeDiffInDays' } } },
      ])
      .toArray();
    return result[0]['averageDays'] || 0;
  }

  async findPaginatedUsers(page: number, limit: number) {
    return await this.userRepository.find({
      skip: (page - 1) * limit,
      take: limit,
    });
  }

  async findSortedUsers() {
    return await this.userRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findUsersWithMultipleSorting(): Promise<User[]> {
    return await this.userRepository.find({
      order: { role: 'ASC', createdAt: 'DESC' },
    });
  }

  async createUser(userDto: CreateUserDto) {
    const existingUser = await this.userRepository.findOne({
      where: { email: userDto.email },
    });
    if (existingUser) {
      throw new Error('Un utilisateur avec cet email existe déjà.');
    }
    const user = this.userRepository.create(userDto);
    return await this.userRepository.save(user);
  }

  async updateUser(idUser: string, updateData: UpdateUserDto) {
    const existingUser = await this.userRepository.findOneById(idUser);
    if (!existingUser) {
      throw new Error('Utilisateur non trouvé');
    }
    const { id, ...userWithoutId } = existingUser;
    const updatedUser = {
      ...userWithoutId,
      ...updateData,
      updatedAt: new Date(),
    };
    await this.userRepository.update(id, updatedUser);
    console.log(`Utilisateur ${id} mis à jour :`, updateData);
    return updatedUser;
  }

  async deactivateOldAccounts(): Promise<void> {
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
    await this.userRepository.updateMany(
      { updatedAt: { $lte: oneYearAgo } },
      { $set: { active: false } },
    );
  }

  async updateUsersRoleByDomain(domain: string, newRole: string) {
    return await this.userRepository.updateMany(
      { email: { $regex: `@${domain}$` } },
      { $set: { role: newRole } },
    );
  }
}
