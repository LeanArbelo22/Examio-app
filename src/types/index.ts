// tipo centralizado de roles
export type UserRole = "alumno" | "profesor" | "admin" | string; //quitar string

// interfaz de usuario
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  password: string; // hashear con bcrypt
}

// API
export interface Persona {
  Nombre: string;
  Apellido: string;
  Cuil: string;
  Correo: string;
}

// hereda de Persona
export interface Alumno extends Persona {
  Matricula: number;
  Estado: string; // activo, inactivo, suspendido
}

// hereda de Persona
export interface Docente extends Persona {
  Legajo: number;
  Estado: boolean; // bit en sql: 1 o 0
}

export interface Carrera {
  Id: number;
  Nombre: string;
  Descripcion: string;
  DuracionSemestres: number;
  Estado?: boolean;
}

export interface Materia {
  Id: number;
  Nombre: string;
  Semestre: number;
  IdCarrera: number; // FK
  Estado: boolean;
}

export interface Division {
  Id: number;
  Descripcion: string;
}

// Para el reporte de comisiones (SP_MateriaDivision_ListarComisiones)
export interface Comision {
  IdMateriaDivision: number;
  Materia: string;
  Division: string;
  DocenteAsignado: string;
}

// para SP_Materia_ListarComisiones
export interface ComisionMateria {
  IdComision: number;
  Division: string;
  DocenteAsignado: string;
}

// para SP_Materia_ListarAlumnos
export interface AlumnoMateria {
  Materia: string;
  Matricula: number;
  NombreAlumno: string;
  Division: string;
}

// materias que vienen de la api de carreras (SP_Carrera_VerPlanDeEstudio) deberia agregar ID en BD
export interface MateriaPlan {
  NombreMateria: string;
  NroSemestre: number;
}

// alumnos que vienen del SP_Carrera_ListarAlumnosInscripts
export interface AlumnoInscripto {
  Matricula: number;
  NombreAlumno: string;
  Carrera: string; // El SP devuelve el nombre de la carrera, aunque ya lo sepamos
}
