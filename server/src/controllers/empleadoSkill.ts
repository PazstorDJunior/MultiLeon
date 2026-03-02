import { Request, Response } from "express";
import EmpleadoSkill from "../models/empleadosSkill";



export const getEmpleadosSkill = async (req: Request, res: Response) => {

    const listESkill = await EmpleadoSkill.findAll();
    res.json(listESkill);

}

export const getEmpleadoSkill = async (req: Request, res: Response) => {
    const { id } = req.params;
    const empleado_skill = await EmpleadoSkill.findByPk(id);

    if (empleado_skill) {
        res.json(empleado_skill)
    } else {
        res.status(404).json({
            msg: `No existe una funcion con el id ${id}`
        })
    }
}

export const deleteEmpleadosSkill = async (req: Request, res: Response) => {
    const { id } = req.params;
    const empleado_skill = await EmpleadoSkill.findByPk(id);

    if (!empleado_skill) {
        res.status(404).json({
            msg: `No existe una funcion con el id ${id}`
        })
    } else {
        await empleado_skill.destroy();
        res.json({
            msg: 'La función se elimino correctamente'
        })
    }
}

export const postEmpleadoSkill = async (req: Request, res: Response) => {
    const { body } = req;

    try {
        await EmpleadoSkill.create(body);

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

export const updateEmpleadoSkill = async (req: Request, res: Response) => {
    const { body } = req;
    const { id } = req.params;

    try {
        const empleado_skill = await EmpleadoSkill.findByPk(id);

        if (empleado_skill) {
            await empleado_skill.update(body)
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