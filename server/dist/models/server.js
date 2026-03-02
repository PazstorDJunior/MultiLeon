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
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const funcion_1 = __importDefault(require("../routes/funcion"));
const user_1 = __importDefault(require("../routes/user"));
const employee_1 = __importDefault(require("../routes/employee"));
const department_1 = __importDefault(require("../routes/department"));
const status_1 = __importDefault(require("../routes/status"));
const position_1 = __importDefault(require("../routes/position"));
const puestoFuncion_1 = __importDefault(require("../routes/puestoFuncion"));
const empleadosSkill_1 = __importDefault(require("../routes/empleadosSkill"));
const connection_1 = __importDefault(require("../db/connection"));
require("../models/associations");
class Server {
    constructor() {
        this.app = (0, express_1.default)();
        this.port = '3001';
        this.port = process.env.PORT || '3001';
        this.listen();
        this.midlewares();
        this.routes();
        this.dbConnect();
    }
    listen() {
        this.app.listen(this.port, () => {
            console.log(`Multifuncionalidad corriendo en el puerto ${this.port}`);
        });
    }
    routes() {
        /*this.app.get('/', (req: Request, res: Response) => {
            res.json({
                msg: 'Api trabajando'
            })
        })*/
        this.app.use('/api/usuarios', user_1.default);
        this.app.use('/api/funciones', funcion_1.default);
        this.app.use('/api/empleados', employee_1.default);
        this.app.use('/api/departamentos', department_1.default);
        this.app.use('/api/estados', status_1.default);
        this.app.use('/api/puestos', position_1.default);
        this.app.use('/api/puestosfunciones', puestoFuncion_1.default);
        this.app.use('/api/empleadosSkill', empleadosSkill_1.default);
    }
    midlewares() {
        this.app.use(express_1.default.json());
        //cors
        this.app.use((0, cors_1.default)());
        // Servir archivos estáticos
        //this.app.use(express.static('frontend'));
        //this.app.use(express.static(path.join(__dirname, '/frontend/browser')));
    }
    dbConnect() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                yield connection_1.default.authenticate();
                console.log('Te has conectado a la base de datos');
                //await db.sync(); //CREA LAS TABLAS SI NO EXISTEN
                //console.log('Modelos sincronizados');
            }
            catch (error) {
                console.log(error);
                console.log('¡Upps! Hubo una falla en la coneccion');
            }
        });
    }
}
exports.default = Server;
