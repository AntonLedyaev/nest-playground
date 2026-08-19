import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, Length } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'aboba@gmail.com', description: 'User Email' })
  @IsString({ message: 'User Name should be a string' })
  @IsEmail({}, { message: 'Not an email' })
  readonly email: string;

  @ApiProperty({ example: '123321', description: 'User password' })
  @IsString({ message: 'Password should be a string' })
  @Length(4, 16, { message: 'Password should be at least 4 characters long' })
  readonly password: string;
}
