"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const validateToken = (req, res, next) => {
    const headerToken = req.headers['authorization'];
    if (headerToken != undefined && headerToken.startsWith('Bearer ')) {
        try {
            const bearerToken = headerToken.slice(7);
            const decodedToken = jsonwebtoken_1.default.verify(bearerToken, process.env.SECRET_KEY || 'pinoe110817');
            console.log('Decoded token:', decodedToken);
            req.user = decodedToken;
            // Verificar el rol necesario para la ruta
            if (decodedToken.rol === 'Admin') {
                next();
            }
            else {
                res.status(403).json({
                    msg: 'Acceso prohibido. No tienes el rol necesario para realizar esta acción.'
                });
            }
        }
        catch (error) {
            res.status(401).json({
                msg: 'Token no válido'
            });
        }
    }
    else {
        res.status(401).json({
            msg: 'Acceso denegado. Token no proporcionado.'
        });
    }
};
exports.default = validateToken;
