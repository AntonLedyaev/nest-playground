import {
  BelongsToMany,
  Column,
  DataType, HasMany,
  Model,
  Table,
} from 'sequelize-typescript';
import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../roles/roles.model';
import { UserRoles } from '../roles/user-roles.model';
import { Post } from '../posts/posts.model';

interface UserCreationAttributes {
  email: string;
  password: string;
}

@Table({ tableName: 'users' })
export class User extends Model<User, UserCreationAttributes> {
  @ApiProperty({ example: '1', description: 'User ID' })
  @Column({
    type: DataType.INTEGER,
    unique: true,
    autoIncrement: true,
    primaryKey: true,
  })
  // @ts-expect-error aboba
  id: number;

  @ApiProperty({ example: 'aboba@gmail.com', description: 'User Email' })
  @Column({ type: DataType.TEXT, unique: true, allowNull: false })
  email: string;

  @ApiProperty({ example: '123321', description: 'User password' })
  @Column({ type: DataType.TEXT, allowNull: false })
  password: string;

  @ApiProperty({ example: 'true', description: 'Is User banned' })
  @Column({ type: DataType.BOOLEAN, defaultValue: false })
  banned: boolean;

  @ApiProperty({
    example: 'Rules violation',
    description: 'Why is user banned',
  })
  @Column({ type: DataType.TEXT, allowNull: false })
  banReason: string;

  @BelongsToMany(() => Role, () => UserRoles)
  roles: Role[];

  @HasMany(() => Post)
  posts: Post[];
}
