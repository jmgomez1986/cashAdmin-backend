import { DataTypes, type Sequelize } from 'sequelize';

export const ExpenseModel = (sequelize: Sequelize) => {
  return sequelize.define(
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
