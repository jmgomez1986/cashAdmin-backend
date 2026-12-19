import { Router } from 'express';
import { body, param } from 'express-validator';
import { AuthController } from '../controllers/AuthController';
import { handleInputErrors } from '../middleware/validation';
import { limiter } from '../config/limiter';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(limiter); // Se mueve aca para limitar todos los endpoints

// /api/auth/create-account
router.post(
  '/create-account',
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Email is not valid'),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long'),
  handleInputErrors,
  AuthController.createAccount,
);

// /api/auth/confirm-account
router.post(
  '/confirm-account',
  body('token').notEmpty().withMessage('Token is required'),
  body('token')
    .isLength({ min: 6, max: 6 })
    .withMessage('Token must be 6 characters long'),
  handleInputErrors,
  AuthController.confirmAccount,
);

// /api/auth/login
router.post(
  '/login',
  body('email').isEmail().withMessage('Email is not valid'),
  body('password').notEmpty().withMessage('Password is required'),
  handleInputErrors,
  AuthController.login,
);

// /api/auth/forgot-password
router.post(
  '/forgot-password',
  body('email').isEmail().withMessage('Email is not valid'),
  handleInputErrors,
  AuthController.forgotPassword,
);

// /api/auth/validate-token
router.post(
  '/validate-token',
  body('token').notEmpty().withMessage('Token is required'),
  body('token')
    .isLength({ min: 6, max: 6 })
    .withMessage('Token must be 6 characters long'),
  handleInputErrors,
  AuthController.validateToken,
);

// /api/auth/reset-password
router.post(
  '/reset-password/:token',
  param('token')
    .notEmpty()
    .withMessage('Token is required')
    .isLength({ min: 6, max: 6 })
    .withMessage('Token must be 6 characters long'),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long'),
  handleInputErrors,
  AuthController.resetPasswordWithToken,
);

// /api/auth/user
router.get('/user', authenticate, AuthController.getUser);

// /api/auth/update-password
router.post(
  '/update-password',
  authenticate,
  body('currentPassword')
    .notEmpty()
    .withMessage('Current Password is required'),
  body('newPassword')
    .isLength({ min: 8 })
    .withMessage('New Password must be at least 8 characters long'),
  handleInputErrors,
  AuthController.updateCurrentUserPassword,
);

// /api/auth/check-password
router.post(
  '/check-password',
  authenticate,
  body('password').notEmpty().withMessage('Password is required'),
  handleInputErrors,
  AuthController.checkPassword,
);

export default router;
