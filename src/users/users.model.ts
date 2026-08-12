import {Column, DataType, Model, Table} from "sequelize-typescript";

interface UserCreationAttributes {
    email: string;
    password: string;
}

@Table({ tableName: 'users' })
export class User extends Model<User, UserCreationAttributes> {
    @Column({type: DataType.INTEGER, unique: true, autoIncrement: true, primaryKey: true })
    // @ts-ignore
    id: number;
    @Column({type: DataType.TEXT, unique: true, allowNull: false })
    email: string;
    @Column({type: DataType.TEXT, allowNull: false })
    password: string;
    @Column({type: DataType.BOOLEAN, defaultValue: false })
    banned: boolean;
    @Column({type: DataType.TEXT, allowNull: false })
    banReason: string;
}
