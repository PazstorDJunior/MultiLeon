import { Request, Response } from "express";
import Employee from "../models/employee";
import Puesto from "../models/position";
import Departamento from "../models/department";
import Funcion from "../models/funcion";
import Estado from "../models/status";
import multer from 'multer';

/*export const getEmployees = async (req: Request, res: Response) => {
    const listEmployees = await Employee.findAll()

    res.json(listEmployees)
}*/

export const getEmpleados = async (req: Request, res: Response) => {
  try {
    const empleados = await Employee.findAll({
      include: [
        {
          model: Puesto,
          as: 'puesto',
          attributes: ['id', 'name'],
        },
        {
          model: Departamento,
          as: 'departamento',
          attributes: ['id', 'name'],
        },
        {
          model: Estado,
          as: 'status',
          attributes: ['id', 'name'],
        },
        {
          model: Funcion,
          as: 'funciones',
          through: { 
            attributes: ['dominio'] }, //nivel
          attributes: ['id', 'name'],
        }
      ],
      //attributes: ['id', 'name', 'picture']
      attributes: ['id', 'name'] // ⚠️ SIN 'picture'

    });

    const resultado = empleados.map((empleado: any) => ({
      id: empleado.id,
      name: empleado.name,
      //picture: empleado.picture,
      pictureUrl: `/api/employees/${empleado.id}/picture`, //enlace para obtener la imagen aparte
      puesto: empleado.puesto?.name,
      departamento: empleado.departamento?.name,
      status: empleado.status?.name,
      funciones: empleado.funciones.map((f: any) => ({
        id: f.id,
        name: f.name,
        dominio: f.empleados_skills?.dominio ?? null
      }))
    }));

    res.json(resultado);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Error al obtener empleados' });
  }
};


export const getEmployee = async (req: Request, res: Response) => {
    const { id } = req.params;
    const employee = await Employee.findByPk(id);

    if (employee) {
        res.json(employee)
    } else {
        res.status(404).json({
            msg: `No existe un empleado con el id ${id}`
        })
    }
}

export const getEmployeeImage = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const employee = await Employee.findByPk(id);

        if (!employee || !employee.getDataValue("picture")) {
            return res.status(404).send("Imagen no encontrada");
        }

        const foto = employee.getDataValue("picture");
        res.setHeader("Content-Type", "image/jpeg");
        res.send(foto);
    } catch (error) {
        console.error("Error al obtener la imagen:", error);
        res.status(500).send("Error del servidor");
    }
};


export const deleteEmployee = async (req: Request, res: Response) => {
    const { id } = req.params;
    const employee = await Employee.findByPk(id);

    if (!employee) {
        res.status(404).json({
            msg: `No existe un empleado con el id ${id}`
        })
    } else {
        await employee.destroy();
        res.json({
            msg: 'El empleado se elimino correctamente'
        })
    }
}

const storage = multer.memoryStorage();
export const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB máximo
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      //cb(new Error('Solo se permiten imágenes'), false);
    }
  }
});

export const postEmployee = async (req: Request, res: Response) => {
  try {
    console.log('Datos recibidos:', req.body);
    console.log('Archivo recibido:', req.file ? 'Sí' : 'No');
    
    const { name, departamentoId, statusId, puestoId } = req.body;
    
    // OBTENER LA IMAGEN CORRECTAMENTE
    const picture = req.file ? req.file.buffer : null;
    
    if (req.file) {
      console.log('Detalles del archivo:');
      console.log('- Nombre:', req.file.originalname);
      console.log('- Tipo:', req.file.mimetype);
      console.log('- Tamaño:', req.file.size);
      console.log('- Buffer length:', req.file.buffer.length);
      console.log('- Primeros bytes:', req.file.buffer.slice(0, 10).toString('hex'));
    }

    const newEmployee = await Employee.create({
      name,
      departamentoId: parseInt(departamentoId),
      statusId: parseInt(statusId),
      puestoId: parseInt(puestoId),
      picture, 
    });

    res.json({ 
      msg: "El empleado fue agregado exitosamente",
      id: newEmployee.id
    });
    
  } catch (error) {
    console.error('Error al crear empleado:', error);
    res.status(500).json({ msg: "Ocurrió un error al crear el empleado." });
  }
};


export const putEmployee = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, departamentoId, statusId, puestoId } = req.body;
    
    const picture = req.file ? req.file.buffer : undefined;
    
    const updateData: any = {
      name,
      departamentoId: parseInt(departamentoId),
      statusId: parseInt(statusId),
      puestoId: parseInt(puestoId),
    };
    
    // Solo actualizar la imagen si se envió una nueva
    if (picture) {
      updateData.picture = picture;
    }

    await Employee.update(updateData, {
      where: { id: parseInt(id) }
    });

    res.json({ msg: "El empleado fue actualizado exitosamente" });
    
  } catch (error) {
    console.error('Error al actualizar empleado:', error);
    res.status(500).json({ msg: "Ocurrió un error al actualizar el empleado." });
  }
};