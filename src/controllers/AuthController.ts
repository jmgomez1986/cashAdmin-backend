import type { Request, Response } from 'express';
import { User } from '../models';
import { hasPassword } from '../utils/auth';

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
      const user = await User.create({ ...req.body, password: hashedPassword });
      await user.save();
      res.status(201).json({ message: 'Account created successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error creating account', error });
    }
  };
}
