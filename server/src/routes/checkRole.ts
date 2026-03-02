// middlewares/checkRole.ts
import { Request, Response, NextFunction } from 'express';

export const checkRole = (rolesPermitidos: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;

    if (!user) {
      return res.status(401).json({ msg: 'No autenticado' });
    }

    if (!rolesPermitidos.includes(user.rol)) {
      return res.status(403).json({ msg: 'Acceso prohibido. Rol insuficiente.' });
    }

    next();
  };
};
