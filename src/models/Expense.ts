import { DataTypes, Model, type Optional, type Sequelize } from 'sequelize';

export interface ExpenseAttributes {
  id: number;
  name: string;
  amount: string; // DECIMAL(10, 2) + pg => string en runtime
  budgetId: number;
}

export type ExpenseCreationAttributes = Optional<ExpenseAttributes, 'id'>;

export class Expense extends Model<ExpenseAttributes, ExpenseCreationAttributes> {
  declare id: number;
  declare name: string;
  declare amount: string;
  declare budgetId: number;
}

export const ExpenseModel = (sequelize: Sequelize) => {
  return sequelize.define<Expense>(
    'Expense',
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
      budgetId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'budgets',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
    },
    {
      tableName: 'expenses',
      timestamps: true,
    },
  );
};
