import { Router } from 'express';
import { body } from 'express-validator';
import { AuthController } from '../controllers/AuthController';
import { handleInputErrors } from '../middleware/validation';

const router = Router();

router.post(
  '/create-account',
  body('name').notEmpty().withMessage('Name is required'),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long'),
  body('email').isEmail().withMessage('Email is not valid'),
  handleInputErrors,
  AuthController.createAccount,
); // /api/auth/create-account

export default router;
