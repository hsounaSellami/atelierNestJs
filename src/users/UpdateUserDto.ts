import { IsString, IsEmail, IsOptional } from "class-validator";
import { CreateUserDto } from "./CreateUserDto";
import { PartialType } from "@nestjs/mapped-types";

export class UpdateUserDto extends PartialType(CreateUserDto) {
@IsEmail()
@IsOptional()
email: string
@IsString()
@IsOptional()
password: string
}