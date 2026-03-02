import { Request, Response } from "express";
import PuestoFuncion from "../models/puestoFuncion";


export const getPuestosFuncion = async (req: Request, res: Response) => {

    const listPF = await PuestoFuncion.findAll();
    res.json(listPF);

}

export const getPuestoFuncion = async (req: Request, res: Response) => {
    const { id } = req.params;
    const puesto_funcion = await PuestoFuncion.findByPk(id);

    if (puesto_funcion) {
        res.json(puesto_funcion)
    } else {
        res.status(404).json({
            msg: `No existe una funcion con el id ${id}`
        })
    }
}

export const deletePuestoFuncion = async (req: Request, res: Response) => {
    const { id } = req.params;
    const puesto_funcion = await PuestoFuncion.findByPk(id);

    if (!puesto_funcion) {
        res.status(404).json({
            msg: `No existe una funcion con el id ${id}`
        })
    } else {
        await puesto_funcion.destroy();
        res.json({
            msg: 'La función se elimino correctamente'
        })
    }
}

export const postPuestoFuncion = async (req: Request, res: Response) => {
    const { body } = req;

    try {
        await PuestoFuncion.create(body);

        res.json({
            msg: 'La función fue agregada exitosamente'
        })
    } catch (error) {
        console.log(error)
        res.json({
            msg: 'Ocurrio un error.'
        })
    }
}

export const updatePuestoFuncion = async (req: Request, res: Response) => {
    const { body } = req;
    const { id } = req.params;

    try {
        const puesto_funcion = await PuestoFuncion.findByPk(id);

        if (puesto_funcion) {
            await puesto_funcion.update(body)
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
}