import { rateLimit } from 'express-rate-limit';

export const limiter = rateLimit({
  windowMs: 60 * 1000, // Cuanto tiempo va a recordar los request - 1 minuto
  limit: 5, // Cuantos request se permiten en el tiepo de windowsMs
  message: { error: 'Request limit reached' },
});
