import { DataTypes, type Sequelize } from 'sequelize';

export const BudgetModel = (sequelize: Sequelize) => {
  return sequelize.define(
    'Budget',
    {
      id: {
        type: DataTypes.INTEGER,
        // defaultValue: DataTypes.UUIDV4,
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
    },
    {
      tableName: 'budgets',
      timestamps: true,
    },
  );
};
