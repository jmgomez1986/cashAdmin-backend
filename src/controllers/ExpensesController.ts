import type { Request, Response } from 'express';
import { Expense } from '../models';

export class ExpensesController {
  static create = async (req: Request, res: Response) => {
    // console.log('Budget Id from params: ', req.params.budgetId); // budget id obtenido de los parametros de la ruta
    // console.log('Budget Id from DB: ', req.budget?.get('id')); // budget id obtenido del middleware validateBudgetExists
    const budgetId = req.budget?.get('id') as number;
    try {
      const expense = await Expense.create({
        ...req.body,
        budgetId: req.budget?.get('id') as number,
      });
      await expense.save();
      res.status(201).json('Expense created successfully');
    } catch (error) {
      res.status(500).json({ message: 'Error creating expense', error });
    }
  };

  static getById = async (req: Request, res: Response) => {
    res.json(req.expense);
  };

  static updateById = async (req: Request, res: Response) => {
    await req.expense.update(req.body);
    res.json('Expense updated successfully');
  };

  static deleteById = async (req: Request, res: Response) => {
    await req.expense.destroy();
    res.json('Expense deleted successfully');
  };
}
