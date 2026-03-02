import { Request, Response } from "express";
import Puesto from "../models/position";

export const getPuestos = async (req: Request, res: Response) => {
    const listPositions = await Puesto.findAll()

    res.json(listPositions)
}

export const getPuesto = async (req: Request, res: Response) => {
    const { id } = req.params;
    const puesto = await Puesto.findByPk(id);

    if (puesto) {
        res.json(puesto)
    } else {
        res.status(404).json({
            msg: `No existe un puesto con el id ${id}`
        })
    }
}

export const postPuesto = async (req: Request, res: Response) => {
    const { body } = req;

    try {
        await Puesto.create(body);

    res.json({
        msg: 'El puesto fue agregado exitosamente'
    })
    } catch (error) {
        console.log(error)
        res.json({
            msg: 'Ocurrio un error.'
        })
    }
}

export const deletePuesto = async (req: Request, res: Response) => {
    const { id } = req.params;
    const puesto = await Puesto.findByPk(id);

    if (!puesto) {
        res.status(404).json({
            msg: `No existe un puesto con el id ${id}`
        })
    } else {
        await puesto.destroy();
        res.json({
            msg: 'El puesto se elimino correctamente'
        })
    }
}