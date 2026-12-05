import type { Request, Response } from 'express';

export class BudgetController {
  static getAll = async (req: Request, res: Response) => {
    console.log('GET /api/budgets');
  };

  static create = async (req: Request, res: Response) => {
    console.log('POST /api/budgets');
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
