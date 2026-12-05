import { db } from '../config/db';
import { BudgetModel } from './Budget';

export const Budget = BudgetModel(db);
