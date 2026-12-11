import { Router } from 'express';
import { body, param } from 'express-validator';
import { BudgetController } from '../controllers/BudgetController';
import { handleInputErrors } from '../middleware/validation';
import { validateBudgetExists, validateBudgetId } from '../middleware/budget';

const router = Router();

// Cada vez que se encuentre un parámetro 'id' en la ruta, se ejecutará el middleware indicado
router.param('budgetId', validateBudgetId);
router.param('budgetId', validateBudgetExists);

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
router.get('/:budgetId', BudgetController.getById);
router.put(
  '/:budgetId',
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
router.delete('/:budgetId', BudgetController.deleteById);

export default router;
