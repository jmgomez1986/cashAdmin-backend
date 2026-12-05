import type { Request, Response } from 'express';
import { Budget } from '../models';

export class BudgetController {
  static getAll = async (req: Request, res: Response) => {
    try {
      const budgets = await Budget.findAll({
        order: [['createdAt', 'DESC']],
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
      budget.save();
      res.status(201).json('Budget created successfully');
    } catch (error) {
      res.status(500).json({ message: 'Error creating budget', error });
    }
  };

  static getById = async (req: Request, res: Response) => {
    console.log('GET /api/budgets/:id');
  };

  static updateById = async (req: Request, res: Response) => {
    console.log('PUT /api/budgets/:id');
  };

  static deleteById = async (req: Request, res: Response) => {
    console.log('DELETE /api/budgets/:id');
  };
}
