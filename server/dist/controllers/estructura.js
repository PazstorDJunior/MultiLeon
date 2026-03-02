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
exports.getEstructuraResumen = void 0;
const department_1 = __importDefault(require("../models/department"));
const position_1 = __importDefault(require("../models/position"));
const employee_1 = __importDefault(require("../models/employee"));
const getEstructuraResumen = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const departamentos = yield department_1.default.findAll({
            include: [
                {
                    model: position_1.default,
                    as: "puestos",
                    include: [
                        {
                            model: employee_1.default,
                            as: "empleados",
                            attributes: ['id']
                        }
                    ]
                }
            ],
            order: [["name", "ASC"]]
        });
        const resultado = departamentos.map(dep => {
            const puestos = dep.getDataValue('puestos') || [];
            return {
                id: dep.getDataValue('id'),
                name: dep.getDataValue('name'),
                puestos: puestos.map((p) => ({
                    id: p.id,
                    name: p.name,
                    personal_requerido: p.personal_requerido || 0,
                    actual: p.empleados ? p.empleados.length : 0
                })),
                totalRequerido: puestos.reduce((acc, p) => acc + (p.personal_requerido || 0), 0),
                totalActual: puestos.reduce((acc, p) => acc + (p.empleados ? p.empleados.length : 0), 0)
            };
        });
        res.json(resultado);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Error al generar la estructura resumida" });
    }
});
exports.getEstructuraResumen = getEstructuraResumen;
/*export const updatePersonalRequerido = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { personal_requerido } = req.body;

  try {
    const puesto = await Puesto.findByPk(id);
    if (!puesto) {
      return res.status(404).json({ msg: "Puesto no encontrado" });
    }

    await puesto.update({ personal_requerido });
    res.json({ msg: "Valor actualizado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error al actualizar valor" });
  }
};*/
