import type { Request, Response } from 'express';
import { Budget, Expense } from '../models';

export class BudgetController {
  static getAll = async (req: Request, res: Response) => {
    try {
      const budgets = await Budget.findAll({
        order: [['createdAt', 'DESC']],
        include: 'expenses',
        // TODO: Fltrar por el usuario autenticado
        // limit: 1,
        // where: {
        //   name: 'Vacaciones',
        // },
      });
      res.status(200).json(budgets);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching budgets', error });
    }
  };

  static create = async (req: Request, res: Response) => {
    try {
      const budget = await Budget.create(req.body);
      await budget.save();
      res.status(201).json('Budget created successfully');
    } catch (error) {
      res.status(500).json({ message: 'Error creating budget', error });
    }
  };

  static getById = async (req: Request, res: Response) => {
    const budget = await Budget.findByPk(req.budget.get('id') as string, {
      include: 'expenses',
    });
    res.json(budget);
  };

  static updateById = async (req: Request, res: Response) => {
    await req.budget.update(req.body);
    res.json('Budget updated successfully');
  };

  static deleteById = async (req: Request, res: Response) => {
    await req.budget.destroy();
    res.json('Budget deleted successfully');
  };
}
