/*export interface Employee{
    id?: number;
    name: string;
    picture: Blob;
    departamentoId: number;
    statusId: number;
    puestoId: number;
}*/

export interface Employee {
  id: number;
  name: string;
  picture: string;
  puesto: string;
  departamento: string;
  status: string;
  funciones: {
    id: number;
    name: string;
    dominio: number | null;
  }[];
}
