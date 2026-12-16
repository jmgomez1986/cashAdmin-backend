import {
  DataTypes,
  Model,
  type Optional,
  type Sequelize,
} from 'sequelize';

export interface UserAttributes {
  id: number;
  name: string;
  email: string;
  password: string;
  token: string | null;
  confirm: boolean;
}

export type UserCreationAttributes = Optional<
  UserAttributes,
  'id' | 'token' | 'confirm'
>;

export class User extends Model<UserAttributes, UserCreationAttributes> {
  declare id: number;
  declare name: string;
  declare email: string;
  declare password: string;
  declare token: string | null;
  declare confirm: boolean;
}

export const UserModel = (sequelize: Sequelize) => {
  return sequelize.define<User>(
    'User',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING(60),
        allowNull: false,
        unique: true,
      },
      password: {
        type: DataTypes.STRING(60),
        allowNull: false,
      },
      token: {
        type: DataTypes.STRING(6),
      },
      confirm: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
    },
    {
      tableName: 'users',
      timestamps: true,
    },
  );
};
