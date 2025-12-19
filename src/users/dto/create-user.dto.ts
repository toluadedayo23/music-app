import { de } from '@faker-js/faker';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import capitalize from 'lodash/capitalize';


export class CreateUserDTO {
  @ApiProperty({ description: 'First name of the user' })
  @IsString()
  @IsNotEmpty()
  @Transform(({value}) => capitalize(value.trim()))
  firstName: string;

  @ApiProperty({ description: 'Last name of the user' })
  @IsString()
  @IsNotEmpty()
  @Transform(({value}) => capitalize(value.trim()))
  lastName: string;

  @ApiProperty({ description: 'Middle name of the user', required: false })
  @IsString()
  @IsOptional()
  @Transform(({value}) => typeof value === 'string' ? capitalize(value.trim()) : value)
  middleName?: string;

  @ApiProperty({ description: 'Email address of the user' })
  @IsEmail()
  @IsNotEmpty()
  @Transform(({value}) => value.trim().toLowerCase())
  email: string;

  @ApiProperty({ description: 'Password for the user account' })
  @IsString()
  @IsNotEmpty()
  password: string;
}