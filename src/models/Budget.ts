import { DataTypes, Model, type Optional, type Sequelize } from 'sequelize';

export interface BudgetAttributes {
  id: number;
  name: string;
  amount: string; // DECIMAL(10, 2) + pg => string en runtime
  userId: number;
}

export type BudgetCreationAttributes = Optional<BudgetAttributes, 'id'>;

export class Budget extends Model<BudgetAttributes, BudgetCreationAttributes> {
  declare id: number;
  declare name: string;
  declare amount: string;
  declare userId: number;
}

export const BudgetModel = (sequelize: Sequelize) => {
  return sequelize.define<Budget>(
    'Budget',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
    },
    {
      tableName: 'budgets',
      timestamps: true,
    },
  );
};
