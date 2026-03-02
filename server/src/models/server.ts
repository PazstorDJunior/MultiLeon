import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import routesFuncion from '../routes/funcion';
import routesUser from '../routes/user';
import routesEmployee from '../routes/employee';
import routesDepartment from '../routes/department';
import routesStatus from '../routes/status';
import routesPositions from '../routes/position';
import routesPF from '../routes/puestoFuncion';
import routesES from '../routes/empleadosSkill';
import db from '../db/connection';
import '../models/associations';
import path from 'path';

class Server {
    private app: Application;
    private port: string;

    constructor() {
        this.app = express();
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

        this.app.use('/api/usuarios', routesUser)
        this.app.use('/api/funciones', routesFuncion)
        this.app.use('/api/empleados', routesEmployee)
        this.app.use('/api/departamentos', routesDepartment)
        this.app.use('/api/estados', routesStatus)
        this.app.use('/api/puestos', routesPositions)
        this.app.use('/api/puestosfunciones', routesPF)
        this.app.use('/api/empleadosSkill', routesES)
    }

    midlewares() {
        this.app.use(express.json());

        //cors
        this.app.use(cors());

        // Servir archivos estáticos
        //this.app.use(express.static('frontend'));
        //this.app.use(express.static(path.join(__dirname, '/frontend/browser')));
    }

    async dbConnect() {
        try {
            await db.authenticate();
            console.log('Te has conectado a la base de datos')
             
            //await db.sync(); //CREA LAS TABLAS SI NO EXISTEN
            //console.log('Modelos sincronizados');

        } catch (error) {
            console.log(error);
            console.log('¡Upps! Hubo una falla en la coneccion')
        }
    }
}

export default Server;