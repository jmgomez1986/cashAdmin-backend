import { Router } from 'express';
import { body, param } from 'express-validator';
import { BudgetController } from '../controllers/BudgetController';
import { handleInputErrors } from '../middleware/validation';

const router = Router();

router.get('/', BudgetController.getAll);
router.post(
  '/',
  body('name').notEmpty().withMessage('Name is required'),
  body('amount')
    .notEmpty()
    .withMessage('Amount is required')
    .isNumeric()
    .withMessage('Amount must be a number')
    .custom((value) => value > 0)
    .withMessage('Amount should be greater than 0'),
  handleInputErrors,
  BudgetController.create,
);
router.get(
  '/:id',
  param('id')
    .isInt()
    .withMessage('Id is not valid')
    .custom((value) => value > 0)
    .withMessage('Id should be greater than 0'),
  handleInputErrors,
  BudgetController.getById,
);
router.put(
  '/:id',
  param('id')
    .isInt()
    .withMessage('Id is not valid')
    .custom((value) => value > 0)
    .withMessage('Id should be greater than 0'),
  body('name').notEmpty().withMessage('Name is required'),
  body('amount')
    .notEmpty()
    .withMessage('Amount is required')
    .isNumeric()
    .withMessage('Amount must be a number')
    .custom((value) => value > 0)
    .withMessage('Amount should be greater than 0'),
  handleInputErrors,
  BudgetController.updateById,
);
router.delete(
  '/:id',
  param('id')
    .isInt()
    .withMessage('Id is not valid')
    .custom((value) => value > 0)
    .withMessage('Id should be greater than 0'),
  handleInputErrors,
  BudgetController.deleteById,
);

export default router;
