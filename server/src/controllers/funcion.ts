import { Request, Response } from "express";
import Funcion from "../models/funcion";
import Puesto from "../models/position";
import Departamento from "../models/department";

export const getFunctions = async (req: Request, res: Response) => {
  try {
    const listSkills = await Funcion.findAll({
      include: [
        {
          model: Puesto,
          as: 'puestos', // alias
          through: { attributes: [] },
          attributes: ['id', 'name'],
          required: false, // incluir funciones sin relaciones
          include: [
            {
              model: Departamento,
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
    const resultado = listSkills.flatMap((funcion: any) => {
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
      return funcion.puestos.map((puesto: any) => ({
        id: funcion.id,
        name: funcion.name,
        puestoId: puesto.id,
        puestoName: puesto.name,
        departamentoId: puesto.departamento?.id || null,
        departamentoName: puesto.departamento?.name || null
      }));
    });

    res.json(resultado);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Error al obtener funciones con sus puestos y departamentos.' });
  }
};


export const getFunction = async (req: Request, res: Response) => {
  const { id } = req.params;
  const funcion = await Funcion.findByPk(id);

  if (funcion) {
    res.json(funcion)
  } else {
    res.status(404).json({
      msg: `No existe una funcion con el id ${id}`
    })
  }
}

export const deleteFunction = async (req: Request, res: Response) => {
  const { id } = req.params;
  const funcion = await Funcion.findByPk(id);

  if (!funcion) {
    res.status(404).json({
      msg: `No existe una funcion con el id ${id}`
    })
  } else {
    await funcion.destroy();
    res.json({
      msg: 'La función se elimino correctamente'
    })
  }
}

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

export const postFunction = async (req: Request, res: Response) => {
  const { name, puestosIds } = req.body;

  try {
    // crear la función
    const nuevaFuncion = await Funcion.create({ name });

    // asociar los puestos si vienen IDs
    if (puestosIds && puestosIds.length > 0) {
      await (nuevaFuncion as any).setPuestos(puestosIds);
    }

    res.json({
      msg: 'La función fue agregada exitosamente',
      funcionId: nuevaFuncion.id
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      msg: 'Ocurrió un error al agregar la función.'
    });
  }
};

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

export const updateFunction = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, puestosIds } = req.body;

  try {
    const funcion = await Funcion.findByPk(id);

    if (!funcion) {
      return res.status(404).json({ msg: 'Función no encontrada' });
    }

    await funcion.update({ name });

    // Actualizar relaciones con puestos
    if (puestosIds && Array.isArray(puestosIds)) {
      await (funcion as any).setPuestos(puestosIds);
    }

    res.json({ msg: 'Función actualizada correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Error al actualizar la función' });
  }
};
