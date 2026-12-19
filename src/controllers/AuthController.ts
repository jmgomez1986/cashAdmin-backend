import type { Request, Response } from 'express';
import { User } from '../models';
import { checkPassword, hasPassword } from '../utils/auth';
import { generateToken } from '../utils/token';
import { AuthEmail } from '../emails/AuthEmail';
import { generateJWT } from '../utils/jwt';

export class AuthController {
  static createAccount = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    // Prevenir duplicados
    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      const error = new Error('User already exists with this email');
      return res.status(409).json({ error: error.message });
    }
    try {
      const hashedPassword = await hasPassword(password);
      const token = generateToken();
      const user = await User.create({
        ...req.body,
        password: hashedPassword,
        token,
      });
      // await user.save(); // Ya con el create se crea el registro en la DB, el save no hace falta
      await AuthEmail.sendConfirmationEmail({
        name: user.name,
        email: user.email,
        token,
      });
      res.status(201).json({ message: 'Account created successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error creating account', error });
    }
  };

  static confirmAccount = async (req: Request, res: Response) => {
    const { token } = req.body;
    const user = await User.findOne({ where: { token } });
    if (!user) return res.status(401).json({ error: 'Invalid token' });

    try {
      /* Al tener la instancia del findone, conviene usar instancia+save */
      user.confirm = true;
      user.token = null;
      await user.save();
      /* Otra forma            
      await User.update(
        {
          token: null,
          confirm: true,
        },
        { where: { token } },
      );
      */
      res.status(200).json({ message: 'Account confirmed successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error confirming account', error });
    }
  };

  static login = async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ where: { email } });
      if (!user)
        return res
          .status(404)
          .json({ error: 'Invalid credentials. User not found' });
      if (!user.confirm)
        return res.status(403).json({ error: 'Account is not confirmed' });
      const passwordCorrect = await checkPassword(user.password, password);
      if (!passwordCorrect)
        return res.status(401).json({ error: 'Password is not valid' });
      const jwt = generateJWT(user.id.toString());
      res.status(200).json({ message: 'Login successfully', webToken: jwt });
    } catch (error) {
      res.status(500).json({ message: 'Error login', error });
    }
  };

  static forgotPassword = async (req: Request, res: Response) => {
    try {
      const { email } = req.body;
      const user = await User.findOne({ where: { email } });
      if (!user) return res.status(404).json({ error: 'User not found' });

      const token = generateToken();

      user.confirm = false;
      user.token = token;
      await user.save();

      await AuthEmail.sendPasswordResetToken({
        name: user.name,
        email: user.email,
        token,
      });

      res.status(200).json({
        message: 'Token for recovery Password was sended successfully',
      });
    } catch (error) {
      res
        .status(500)
        .json({ message: 'Error send token for recovery password', error });
    }
  };

  static validateToken = async (req: Request, res: Response) => {
    try {
      const { token } = req.body;
      const tokenExists = await User.findOne({ where: { token } });
      if (!tokenExists) return res.status(404).json({ error: 'Invalid token' });

      res.status(200).json({
        message: 'Token valid',
      });
    } catch (error) {
      res.status(500).json({ message: 'Error validate account', error });
    }
  };

  static resetPasswordWithToken = async (req: Request, res: Response) => {
    try {
      const { token } = req.params;
      const { password } = req.body;
      const user = await User.findOne({ where: { token } });
      if (!user)
        return res
          .status(404)
          .json({ error: 'User not found with this token' });
      const hashedPassword = await hasPassword(password);
      user.password = hashedPassword;
      user.confirm = true;
      user.token = null;
      await user.save();

      res.status(200).json({
        message: 'Reset password successfully',
      });
    } catch (error) {
      res.status(500).json({ message: 'Error at reseting password', error });
    }
  };

  static getUser = async (req: Request, res: Response) => {
    res.status(200).json(req.user);
  };

  static updateCurrentUserPassword = async (req: Request, res: Response) => {
    const { currentPassword, newPassword } = req.body;

    const { id } = req.user;

    const user = await User.findByPk(id);

    const isPasswordCorrect = await checkPassword(
      user.password,
      currentPassword,
    );

    if (!isPasswordCorrect)
      return res.status(401).json({ error: 'Current Password is incorrect' });

    const newPasswordHashed = await hasPassword(newPassword);

    user.password = newPasswordHashed;
    await user.save();

    res.status(200).json('Password has been changed successfully');
  };

  static checkPassword = async (req: Request, res: Response) => {
    const { password } = req.body;

    const { id } = req.user;

    const user = await User.findByPk(id);

    const isPasswordCorrect = await checkPassword(user.password, password);

    if (!isPasswordCorrect)
      return res.status(401).json({ error: 'Password is incorrect' });

    res.status(200).json('Password is correct');
  };
}
