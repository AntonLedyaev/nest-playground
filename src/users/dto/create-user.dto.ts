import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'aboba@gmail.com', description: 'User Email' })
  readonly email: string;

  @ApiProperty({ example: '123321', description: 'User password' })
  readonly password: string;
}
