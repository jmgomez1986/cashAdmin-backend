import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';

dotenv.config();

export const generateJWT = (id: string) => {
  const token = jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
  return token;
};
