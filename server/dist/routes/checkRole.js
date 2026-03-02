"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkRole = void 0;
const checkRole = (rolesPermitidos) => {
    return (req, res, next) => {
        const user = req.user;
        if (!user) {
            return res.status(401).json({ msg: 'No autenticado' });
        }
        if (!rolesPermitidos.includes(user.rol)) {
            return res.status(403).json({ msg: 'Acceso prohibido. Rol insuficiente.' });
        }
        next();
    };
};
exports.checkRole = checkRole;
