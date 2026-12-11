import { db } from '../config/db';
import { BudgetModel } from './Budget';
import { ExpenseModel } from './Expense';

// Instanciamos los modelos pasando la conexión de Sequelize (db)
export const Budget = BudgetModel(db);
export const Expense = ExpenseModel(db);

/*
 * Asociación: Expense pertenece a Budget (relación N:1)
 *
 * belongsTo indica que cada registro de la tabla 'expenses' está vinculado
 * a un solo registro de la tabla 'budgets'.
 *
 * foreignKey: 'budgetId' -> la columna en la tabla 'expenses' que guarda el id del presupuesto.
 *   Esta columna ya está definida en Expense.ts como foreign key references a budgets.id.
 *
 * as: 'budget' -> alias para usar en consultas con .include(), ej:
 *   Expense.findAll({ include: [{ model: Budget, as: 'budget' }] })
 */
Expense.belongsTo(Budget, {
  foreignKey: 'budgetId',
  as: 'budget',
});

/*
 * Asociación: Budget tiene muchos Expense (relación 1:N)
 *
 * hasMany indica que un registro de la tabla 'budgets' puede tener múltiples
 * registros relacionados en la tabla 'expenses'.
 *
 * foreignKey: 'budgetId' -> misma columna usada en belongsTo; Sequelize sabe que
 *   usa esa columna para hacer el JOIN entre ambas tablas.
 *
 * as: 'expenses' -> alias para consultas, ej:
 *   Budget.findByPk(1, { include: [{ model: Expense, as: 'expenses' }] })
 *
 * Juntas, belongsTo y hasMany definen una relación uno a muchos bidireccional:
 *   - Un presupuesto puede tener muchos gastos.
 *   - Cada gasto pertenece a un solo presupuesto.
 */
Budget.hasMany(Expense, {
  foreignKey: 'budgetId',
  as: 'expenses',
  onUpdate: 'CASCADE', // Si se actualiza el id de un presupuesto, se actualizan los gastos asociados
  onDelete: 'CASCADE', // Si se elimina un presupuesto, se eliminan sus gastos asociados
});
