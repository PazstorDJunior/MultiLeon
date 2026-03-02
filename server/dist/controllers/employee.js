"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.putEmployee = exports.postEmployee = exports.upload = exports.deleteEmployee = exports.getEmployeeImage = exports.getEmployee = exports.getEmpleados = void 0;
const employee_1 = __importDefault(require("../models/employee"));
const position_1 = __importDefault(require("../models/position"));
const department_1 = __importDefault(require("../models/department"));
const funcion_1 = __importDefault(require("../models/funcion"));
const status_1 = __importDefault(require("../models/status"));
const multer_1 = __importDefault(require("multer"));
/*export const getEmployees = async (req: Request, res: Response) => {
    const listEmployees = await Employee.findAll()

    res.json(listEmployees)
}*/
const getEmpleados = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const empleados = yield employee_1.default.findAll({
            include: [
                {
                    model: position_1.default,
                    as: 'puesto',
                    attributes: ['id', 'name'],
                },
                {
                    model: department_1.default,
                    as: 'departamento',
                    attributes: ['id', 'name'],
                },
                {
                    model: status_1.default,
                    as: 'status',
                    attributes: ['id', 'name'],
                },
                {
                    model: funcion_1.default,
                    as: 'funciones',
                    through: {
                        attributes: ['dominio']
                    }, //nivel
                    attributes: ['id', 'name'],
                }
            ],
            //attributes: ['id', 'name', 'picture']
            attributes: ['id', 'name'] // ⚠️ SIN 'picture'
        });
        const resultado = empleados.map((empleado) => {
            var _a, _b, _c;
            return ({
                id: empleado.id,
                name: empleado.name,
                //picture: empleado.picture,
                pictureUrl: `/api/employees/${empleado.id}/picture`, //enlace para obtener la imagen aparte
                puesto: (_a = empleado.puesto) === null || _a === void 0 ? void 0 : _a.name,
                departamento: (_b = empleado.departamento) === null || _b === void 0 ? void 0 : _b.name,
                status: (_c = empleado.status) === null || _c === void 0 ? void 0 : _c.name,
                funciones: empleado.funciones.map((f) => {
                    var _a, _b;
                    return ({
                        id: f.id,
                        name: f.name,
                        dominio: (_b = (_a = f.empleados_skills) === null || _a === void 0 ? void 0 : _a.dominio) !== null && _b !== void 0 ? _b : null
                    });
                })
            });
        });
        res.json(resultado);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error al obtener empleados' });
    }
});
exports.getEmpleados = getEmpleados;
const getEmployee = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const employee = yield employee_1.default.findByPk(id);
    if (employee) {
        res.json(employee);
    }
    else {
        res.status(404).json({
            msg: `No existe un empleado con el id ${id}`
        });
    }
});
exports.getEmployee = getEmployee;
const getEmployeeImage = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const employee = yield employee_1.default.findByPk(id);
        if (!employee || !employee.getDataValue("picture")) {
            return res.status(404).send("Imagen no encontrada");
        }
        const foto = employee.getDataValue("picture");
        res.setHeader("Content-Type", "image/jpeg");
        res.send(foto);
    }
    catch (error) {
        console.error("Error al obtener la imagen:", error);
        res.status(500).send("Error del servidor");
    }
});
exports.getEmployeeImage = getEmployeeImage;
const deleteEmployee = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const employee = yield employee_1.default.findByPk(id);
    if (!employee) {
        res.status(404).json({
            msg: `No existe un empleado con el id ${id}`
        });
    }
    else {
        yield employee.destroy();
        res.json({
            msg: 'El empleado se elimino correctamente'
        });
    }
});
exports.deleteEmployee = deleteEmployee;
const storage = multer_1.default.memoryStorage();
exports.upload = (0, multer_1.default)({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB máximo
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        }
        else {
            //cb(new Error('Solo se permiten imágenes'), false);
        }
    }
});
const postEmployee = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log('Datos recibidos:', req.body);
        console.log('Archivo recibido:', req.file ? 'Sí' : 'No');
        const { name, departamentoId, statusId, puestoId } = req.body;
        // OBTENER LA IMAGEN CORRECTAMENTE
        const picture = req.file ? req.file.buffer : null;
        if (req.file) {
            console.log('Detalles del archivo:');
            console.log('- Nombre:', req.file.originalname);
            console.log('- Tipo:', req.file.mimetype);
            console.log('- Tamaño:', req.file.size);
            console.log('- Buffer length:', req.file.buffer.length);
            console.log('- Primeros bytes:', req.file.buffer.slice(0, 10).toString('hex'));
        }
        const newEmployee = yield employee_1.default.create({
            name,
            departamentoId: parseInt(departamentoId),
            statusId: parseInt(statusId),
            puestoId: parseInt(puestoId),
            picture,
        });
        res.json({
            msg: "El empleado fue agregado exitosamente",
            id: newEmployee.id
        });
    }
    catch (error) {
        console.error('Error al crear empleado:', error);
        res.status(500).json({ msg: "Ocurrió un error al crear el empleado." });
    }
});
exports.postEmployee = postEmployee;
const putEmployee = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const { name, departamentoId, statusId, puestoId } = req.body;
        const picture = req.file ? req.file.buffer : undefined;
        const updateData = {
            name,
            departamentoId: parseInt(departamentoId),
            statusId: parseInt(statusId),
            puestoId: parseInt(puestoId),
        };
        // Solo actualizar la imagen si se envió una nueva
        if (picture) {
            updateData.picture = picture;
        }
        yield employee_1.default.update(updateData, {
            where: { id: parseInt(id) }
        });
        res.json({ msg: "El empleado fue actualizado exitosamente" });
    }
    catch (error) {
        console.error('Error al actualizar empleado:', error);
        res.status(500).json({ msg: "Ocurrió un error al actualizar el empleado." });
    }
});
exports.putEmployee = putEmployee;
