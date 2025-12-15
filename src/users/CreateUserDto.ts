import { IsString, IsNotEmpty, IsEmail, IsOptional, IsDate } from 'class-validator';
import { Column } from 'typeorm';
export class CreateUserDto {



@IsEmail()
@IsNotEmpty({ message: 'Email should not be empty' })
email: string;

@IsString()
@IsOptional()
password: string

@IsString()
status: string;
@Column()
  @IsString()
  role: string;
  @Column()
  @IsDate()
  @IsNotEmpty({ message: 'Email should not be empty' })
  createdAt: Date;
  @Column()
  @IsDate()
  @IsNotEmpty({ message: 'Email should not be empty' })
  updatedAt: Date;
}