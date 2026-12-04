import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
// Importar modelos para que se registren en db
import { BudgetModel } from '../models/index';

dotenv.config();

if (!process.env.DATABASE_URL) {
  throw new Error(
    'DATABASE_URL no definida. Revisa que exista el archivo .env en la raíz del proyecto.',
  );
}

export const db = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  },
});

// Registro de modelos
export const Budget = BudgetModel(db);
