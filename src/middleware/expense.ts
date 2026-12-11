import { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { Expense } from '../models';

/*
 * Con esto declaramos que el objeto Request de Express tiene una propiedad expense opcional de tipo Expense,
 * para pasar el gasto encontrado en el request hacia el siguiente middleware
 */

declare global {
  namespace Express {
    interface Request {
      expense?: InstanceType<typeof Expense>;
    }
  }
}

export const validateExpenseInput = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  await body('name').notEmpty().withMessage('Name is required').run(req);
  await body('amount')
    .notEmpty()
    .withMessage('Amount is required')
    .isNumeric()
    .withMessage('Amount must be a number')
    .custom((value) => value > 0)
    .withMessage('Amount should be greater than 0')
    .run(req);

  next();
};

export const validateExpenseExists = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { expenseId } = req.params;
  try {
    const expense = await Expense.findByPk(expenseId as string);
    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }
    req.expense = expense;
    next();
  } catch (error: unknown) {
    console.error('Error fetching expense with ID:', error);
    return res
      .status(500)
      .json({ message: `Error fetching expense with ID: ${expenseId}` });
  }
};

export const validateExpenseId = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  await param('expenseId')
    .isInt()
    .withMessage('Id is not valid')
    .custom((value) => value > 0)
    .withMessage('Id should be greater than 0')
    .run(req);

  let errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  next();
};
