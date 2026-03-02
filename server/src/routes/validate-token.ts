import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const validateToken = (req: Request, res: Response, next: NextFunction) => {
    const headerToken = req.headers['authorization']

    if (headerToken != undefined && headerToken.startsWith('Bearer ')) {
        
        try {
            const bearerToken = headerToken.slice(7);
            const decodedToken: any = jwt.verify(bearerToken, process.env.SECRET_KEY || 'pinoe110817');

             console.log('Decoded token:', decodedToken);
             
             (req as any).user = decodedToken;

            // Verificar el rol necesario para la ruta
            if (decodedToken.rol === 'Admin') {
                next();
            } else {
                res.status(403).json({
                    msg: 'Acceso prohibido. No tienes el rol necesario para realizar esta acción.'
                });
            }
        } catch (error) {
            res.status(401).json({
                msg: 'Token no válido'
            });
        }
    } else {
        res.status(401).json({
            msg: 'Acceso denegado. Token no proporcionado.'
        });
    }
}

export default validateToken;
