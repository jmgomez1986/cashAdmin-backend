import { Request, Response, NextFunction } from 'express';
import { body } from 'express-validator';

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
