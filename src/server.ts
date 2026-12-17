import express from 'express';
import colors from 'colors';
import morgan from 'morgan';
import { db } from './config/db';
import budgetRouter from './routes//budgetRouter';
import authRouter from './routes/authRouter';

const connectDB = async () => {
  try {
    await db.authenticate();
    db.sync();
    console.log(colors.green.bold('Database connected successfully'));
  } catch (error) {
    // console.error(error);
    console.log(colors.red.bold('Database connected failed'));
  }
};

connectDB();

const app = express();

app.use(morgan('dev')); // logger de peticiones HTTP. Es un middleware que, por cada request que llega al servidor, imprime una línea en la consola. Con el formato 'dev'

app.use(express.json());

app.use('/api/budgets', budgetRouter);
app.use('/api/auth', authRouter);

export default app;
