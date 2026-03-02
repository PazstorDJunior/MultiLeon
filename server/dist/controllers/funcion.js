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
exports.updateFunction = exports.postFunction = exports.deleteFunction = exports.getFunction = exports.getFunctions = void 0;
const funcion_1 = __importDefault(require("../models/funcion"));
const position_1 = __importDefault(require("../models/position"));
const department_1 = __importDefault(require("../models/department"));
const getFunctions = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const listSkills = yield funcion_1.default.findAll({
            include: [
                {
                    model: position_1.default,
                    as: 'puestos', // alias
                    through: { attributes: [] },
                    attributes: ['id', 'name'],
                    required: false, // incluir funciones sin relaciones
                    include: [
                        {
                            model: department_1.default,
                            as: 'departamento', // alias
                            attributes: ['id', 'name'],
                            required: false
                        }
                    ]
                }
            ],
            attributes: ['id', 'name']
        });
        // Reestructurar para el frontend
        const resultado = listSkills.flatMap((funcion) => {
            // Si la función no tiene puestos asociados, retorna la función sola
            if (!funcion.puestos || funcion.puestos.length === 0) {
                return [{
                        id: funcion.id,
                        name: funcion.name,
                        puestoId: null,
                        puestoName: null,
                        departamentoId: null,
                        departamentoName: null
                    }];
            }
            // Si tiene puestos asociados, mapea como antes
            return funcion.puestos.map((puesto) => {
                var _a, _b;
                return ({
                    id: funcion.id,
                    name: funcion.name,
                    puestoId: puesto.id,
                    puestoName: puesto.name,
                    departamentoId: ((_a = puesto.departamento) === null || _a === void 0 ? void 0 : _a.id) || null,
                    departamentoName: ((_b = puesto.departamento) === null || _b === void 0 ? void 0 : _b.name) || null
                });
            });
        });
        res.json(resultado);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error al obtener funciones con sus puestos y departamentos.' });
    }
});
exports.getFunctions = getFunctions;
const getFunction = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const funcion = yield funcion_1.default.findByPk(id);
    if (funcion) {
        res.json(funcion);
    }
    else {
        res.status(404).json({
            msg: `No existe una funcion con el id ${id}`
        });
    }
});
exports.getFunction = getFunction;
const deleteFunction = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const funcion = yield funcion_1.default.findByPk(id);
    if (!funcion) {
        res.status(404).json({
            msg: `No existe una funcion con el id ${id}`
        });
    }
    else {
        yield funcion.destroy();
        res.json({
            msg: 'La función se elimino correctamente'
        });
    }
});
exports.deleteFunction = deleteFunction;
/*export const postFunction = async (req: Request, res: Response) => {
    const { body } = req;

    try {
        await Funcion.create(body);

    res.json({
        msg: 'La función fue agregada exitosamente'
    })
    } catch (error) {
        console.log(error)
        res.json({
            msg: 'Ocurrio un error.'
        })
    }
}*/
const postFunction = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { name, puestosIds } = req.body;
    try {
        // crear la función
        const nuevaFuncion = yield funcion_1.default.create({ name });
        // asociar los puestos si vienen IDs
        if (puestosIds && puestosIds.length > 0) {
            yield nuevaFuncion.setPuestos(puestosIds);
        }
        res.json({
            msg: 'La función fue agregada exitosamente',
            funcionId: nuevaFuncion.id
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            msg: 'Ocurrió un error al agregar la función.'
        });
    }
});
exports.postFunction = postFunction;
/*export const updateFunction = async (req: Request, res: Response) => {
  const { body } = req;
  const { id } = req.params;

  try {
    const funcion = await Funcion.findByPk(id);

    if (funcion) {
      await funcion.update(body)
      res.json({
        msg: 'La función fu actualizada con exito'
      })
    } else {
      res.status(404).json({
        msg: `No existe una funcion con el id ${id}`
      })
    }
  } catch (error) {
    console.log(error)
    res.json({
      msg: 'Ocurrio un error.'
    })
  }
}*/
const updateFunction = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const { name, puestosIds } = req.body;
    try {
        const funcion = yield funcion_1.default.findByPk(id);
        if (!funcion) {
            return res.status(404).json({ msg: 'Función no encontrada' });
        }
        yield funcion.update({ name });
        // Actualizar relaciones con puestos
        if (puestosIds && Array.isArray(puestosIds)) {
            yield funcion.setPuestos(puestosIds);
        }
        res.json({ msg: 'Función actualizada correctamente' });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error al actualizar la función' });
    }
});
exports.updateFunction = updateFunction;
