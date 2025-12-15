import {
  Entity,
  ObjectIdColumn,
  ObjectId,
  Column,
  BeforeInsert,
  AfterInsert,
  AfterUpdate,
  BeforeRemove,
  AfterLoad,
} from 'typeorm';
import { IsString, IsEmail, IsBoolean, IsDate } from 'class-validator';
import { Logger } from '@nestjs/common';

@Entity()
export class User {
  @AfterInsert()
  logAfterInsert() {
    Logger.log('User entity instance created', 'UserEntity');
  }
  @AfterUpdate()
  logAfterUpdate() {
    Logger.log('User entity instance updated', 'UserEntity');
  }

  @BeforeInsert()
  logInsert() {
    Logger.log('Creating User entity instance', 'UserEntity');
  }

  @BeforeRemove()
  logBeforeRemove() {
    Logger.log(
      `Suppression de l'utilisateur avec l'id : ${this.id}`,
      'UserEntity',
    );
  }

  @AfterLoad()
  logAfterLoad() {
    Logger.log(`Utilisateur récupéré : ${this.id}`, 'UserEntity');
  }

  @ObjectIdColumn()
  id: ObjectId;

  @Column()
  @IsEmail()
  email: string;

  @Column()
  @IsString()
  password: string;

  @Column({ default: false })
  @IsBoolean()
  active: boolean;

  @Column()
  @IsString()
  role: string;
  @Column()
  @IsDate()
  createdAt: Date;
  @Column()
  @IsDate()
  updatedAt: Date;
}
