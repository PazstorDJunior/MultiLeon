import { Request, Response } from "express";
import Estado from "../models/status";

export const getEstados = async (req: Request, res: Response) => {
    const listEstados = await Estado.findAll()

    res.json(listEstados)
}

export const getEstado = async (req: Request, res: Response) => {
    const { id } = req.params;
    const estado = await Estado.findByPk(id);

    if (estado) {
        res.json(estado)
    } else {
        res.status(404).json({
            msg: `No existe un status con el id ${id}`
        })
    }
}

export const deleteEstado = async (req: Request, res: Response) => {
    const { id } = req.params;
    const estado = await Estado.findByPk(id);

    if (!estado) {
        res.status(404).json({
            msg: `No existe un status con el id ${id}`
        })
    } else {
        await estado.destroy();
        res.json({
            msg: 'El status se elimino correctamente'
        })
    }
}

export const postEstado = async (req: Request, res: Response) => {
    const { body } = req;

    try {
        await Estado.create(body);

    res.json({
        msg: 'El status fue agregado exitosamente'
    })
    } catch (error) {
        console.log(error)
        res.json({
            msg: 'Ocurrio un error.'
        })
    }
}

export const updateEstado = async (req: Request, res: Response) => {
    const { body } = req;
    const { id } = req.params;

    try {
        const estado = await Estado.findByPk(id);

    if (estado) {
        await estado.update(body)
        res.json({
            msg: 'El status fue actualizado con exito'
        })
    } else {
        res.status(404).json({
            msg: `No existe un status con el id ${id}`
        })
    }    
    } catch (error) {
        console.log(error)
        res.json({
            msg: 'Ocurrio un error.'
        })
    }
}