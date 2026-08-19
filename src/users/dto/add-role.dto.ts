import { IsString, IsNumber } from 'class-validator';

export class AddRoleDto {
  @IsString({ message: 'Role name should be a string' })
  readonly value: string;
  @IsNumber({}, { message: 'userId should be a number' })
  readonly userId: number;
}
