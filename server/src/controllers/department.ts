import { Request, Response } from "express";
import Departamento from "../models/department";

export const getDepartments = async (req: Request, res: Response) => {
    const listDepartments = await Departamento.findAll()

    res.json(listDepartments)
}

export const getDepartment = async (req: Request, res: Response) => {
    const { id } = req.params;
    const departamento = await Departamento.findByPk(id);

    if (departamento) {
        res.json(departamento)
    } else {
        res.status(404).json({
            msg: `No existe un departamento con el id ${id}`
        })
    }
}

export const deleteDepartment = async (req: Request, res: Response) => {
    const { id } = req.params;
    const departamento = await Departamento.findByPk(id);

    if (!departamento) {
        res.status(404).json({
            msg: `No existe un departamento con el id ${id}`
        })
    } else {
        await departamento.destroy();
        res.json({
            msg: 'El departamento se elimino correctamente'
        })
    }
}

export const postDepartment = async (req: Request, res: Response) => {
    const { body } = req;

    try {
        await Departamento.create(body);

    res.json({
        msg: 'El departamento fue agregado exitosamente'
    })
    } catch (error) {
        console.log(error)
        res.json({
            msg: 'Ocurrio un error.'
        })
    }
}

export const updateDepartment = async (req: Request, res: Response) => {
    const { body } = req;
    const { id } = req.params;

    try {
        const departamento = await Departamento.findByPk(id);

    if (departamento) {
        await departamento.update(body)
        res.json({
            msg: 'El departamento fue actualizado con exito'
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