import { Request, Response, NextFunction } from 'express';
import { User } from '../models';
import { decodedJWT } from '../utils/jwt';

declare global {
  namespace Express {
    interface Request {
      user?: InstanceType<typeof User>;
    }
  }
}

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const bearer = req.headers.authorization;
  if (!bearer) return res.status(401).json({ error: 'Not Authorized' });
  const [, token] = bearer.split(' ');
  if (!token) return res.status(401).json({ error: 'Invalid Token' });
  try {
    const decoded = decodedJWT(token);
    if (typeof decoded === 'object' && decoded.id) {
      const user = await User.findByPk(decoded.id, {
        attributes: ['id', 'name', 'email'],
      });

      if (!user) return res.status(404).json({ error: 'User not found' });
      req.user = user;
      next();
    }
  } catch (error) {
    return res.status(500).json({ message: 'Invalid Token', error });
  }
};
