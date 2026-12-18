import { Router } from 'express';
import { body } from 'express-validator';
import { AuthController } from '../controllers/AuthController';
import { handleInputErrors } from '../middleware/validation';
import { limiter } from '../config/limiter';

const router = Router();

router.use(limiter); // Se mueve aca para limitar todos los endpoints

router.post(
  '/create-account',
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Email is not valid'),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long'),
  handleInputErrors,
  AuthController.createAccount,
); // /api/auth/create-account

router.post(
  '/confirm-account',
  body('token').notEmpty().withMessage('Token is required'),
  body('token')
    .isLength({ min: 6, max: 6 })
    .withMessage('Token must be 6 characters long'),
  handleInputErrors,
  AuthController.confirmAccount,
);

router.post(
  '/login',
  body('email').isEmail().withMessage('Email is not valid'),
  body('password').notEmpty().withMessage('Password is required'),
  handleInputErrors,
  AuthController.login,
);

export default router;
