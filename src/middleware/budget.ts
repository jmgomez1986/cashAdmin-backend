import { Request, Response, NextFunction } from 'express';
import { param, body, validationResult } from 'express-validator';
import { Budget } from '../models';

/*
 * Con esto declaramos que el objeto Request de Express tiene una propiedad budget opcional de tipo Budget,
 * para pasar el presupuesto encontrado en el request hacia el siguiente middleware
 */

declare global {
  namespace Express {
    interface Request {
      budget?: InstanceType<typeof Budget>;
    }
  }
}

export const validateBudgetId = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  await param('budgetId')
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

export const validateBudgetExists = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { budgetId } = req.params;
  try {
    const budget = await Budget.findByPk(budgetId as string);
    if (!budget) {
      return res.status(404).json({ message: 'Budget not found' });
    }
    req.budget = budget;
    next();
  } catch (error: unknown) {
    console.error('Error fetching budget with ID:', error);
    return res
      .status(500)
      .json({ message: `Error fetching budget with ID: ${budgetId}` });
  }
};

export const validateBudgetInput = async (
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
