import { Request, Response } from "express";
import User from "../models/user";
import jwt from 'jsonwebtoken';    


export const getUsers = async (req: Request, res: Response) => {
    const listUsers = await User.findAll()

    res.json(listUsers)
}

export const getUser = async (req: Request, res: Response) => {
    const { id } = req.params;
    const user = await User.findByPk(id);

    if (user) {
        res.json(user)
    } else {
        res.status(404).json({
            msg: `No existe una funcion con el id ${id}`
        })
    }
}

export const deleteUser = async (req: Request, res: Response) => {
    const { id } = req.params;
    const user = await User.findByPk(id);

    if (!user) {
        res.status(404).json({
            msg: `No existe una funcion con el id ${id}`
        })
    } else {
        await user.destroy();
        res.json({
            msg: 'El usuario se elimino correctamente'
        })
    }
}

    export const postUser = async (req: Request, res: Response) => {
        const { body } = req;

        try {
            await User.create(body);

        res.json({
            msg: 'El usuario fue agregado exitosamente'
        })
        } catch (error) {   
            console.log(error)
            res.json({
                msg: 'Ocurrio un error.'
            })
        }
    }

export const updateUser = async (req: Request, res: Response) => {
    const { body } = req;
    const { id } = req.params;

    try {
        const user = await User.findByPk(id);

    if (user) {
        await user.update(body)
        res.json({
            msg: 'El usuario fue actualizado con exito'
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

export const loginUser = async (req: Request, res: Response) => {

    const { name, password } = req.body;

   // Validamos si el usuario existe en la base de datos
   const user: any = await User.findOne({ where: { name: name } });

   if(!user) {
        res.status(400).json({
            msg: `No existe un usuario con el nombre ${name} en la base datos`
        })
   }

   // Validamos password
if (password !== user.password) {
    res.status(400).json({
        msg: 'Contraseña Incorrecta'
    });
}
   // Generamos token
    const token = jwt.sign({
        name: name,
        rol: user.rol  
    }, process.env.SECRET_KEY || 'pinoe110817');
    
    res.json(token);
}