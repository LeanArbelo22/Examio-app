// app/admin/alumnos/page.tsx
"use client";

import { useState } from "react";
import { AdminForm } from "@/components/forms/AdminForm";
import { AdminTable } from "@/components/admin/AdminTable";
import { Modal } from "@/components/modals/Modal"; // Asumiendo esta ruta
import type { Field } from "@/components/forms/AdminForm";
import { INITIAL_CARRERAS as CARRERAS, ALUMNOS, CARRERAS_MAP, Alumno,  } from "../../../../../../data";

// ⬅️ CAMBIO 1: Extendemos la interfaz para almacenar la ID de la carrera principal
interface AlumnoWithCareer extends Alumno {
    carreraIdPrincipal?: string; 
}

// Tipo auxiliar del formulario
type NewAlumnoData = Record<string, any>; 
interface MateriaInscripta {
    id: string;
    nombre: string;
    carreraNombre: string;
}

// ⬅️ CAMBIO 2: Lógica para determinar la carrera principal de los alumnos existentes
const getPrimaryCareerId = (alumnoId: string): string | undefined => {
    for (const carrera of CARRERAS) {
        if (carrera.alumnosMatriculados.includes(alumnoId)) {
            return carrera.id;
        }
    }
    return undefined;
};

const initialAlumnosWithCareer: AlumnoWithCareer[] = ALUMNOS.map(alumno => ({
    ...alumno,
    carreraIdPrincipal: getPrimaryCareerId(alumno.id)
}));


export default function AlumnosPage() {
    const [openSection, setOpenSection] = useState<"ver" | "agregar" | null>("ver"); 
    // ⬅️ USAMOS EL ARRAY INICIALMENTE PROCESADO
    const [alumnos, setAlumnos] = useState<AlumnoWithCareer[]>(initialAlumnosWithCareer); 
    
    // Estados del Modal
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [materiasInscriptas, setMateriasInscriptas] = useState<MateriaInscripta[]>([]);
    const [selectedAlumno, setSelectedAlumno] = useState<Alumno | null>(null);


    const toggleSection = (section: "ver" | "agregar") =>
        setOpenSection((prev) => (prev === section ? null : section));

    // Opciones para el select de Carreras (dinámico)
    const carreraOptions = CARRERAS.map(c => ({ 
        value: c.id, 
        label: c.nombre 
    }));

    // Campos del formulario
    const fields: Field[] = [
        { name: "nombre", label: "Nombre completo" },
        { name: "email", label: "Correo institucional", type: "email" },
        { name: "id", label: "Legajo (ID)", type: "text" }, 
        { name: "dni", label: "DNI", type: "number" },
        {
            name: "carreraId", 
            label: "Carrera de Matriculación", // Cambiado el label para claridad
            type: "select",
            options: carreraOptions,
        },
    ];

    // ⬅️ CAMBIO 3: Lógica para agregar un nuevo alumno (guardando carreraId)
    const handleAddAlumno = (data: NewAlumnoData) => {
        if (alumnos.some(a => a.id === data.id)) {
            alert("Error: El Legajo (ID) ya existe.");
            return;
        }

        const newAlumno: AlumnoWithCareer = {
            id: data.id as string,
            nombre: data.nombre as string,
            email: data.email as string,
            carreraIdPrincipal: data.carreraId as string, // ⬅️ GUARDAMOS LA ID DE LA CARRERA
        };

        setAlumnos((prevAlumnos) => [...prevAlumnos, newAlumno]);
        setOpenSection("ver");
    };

    // Lógica para buscar materias inscriptas para el modal (sin cambios)
    const handleViewMaterias = (row: Record<string, any>) => {
        const alumno = row as Alumno;
        setSelectedAlumno(alumno);
        
        const inscriptas: MateriaInscripta[] = [];
        
        CARRERAS.forEach(carrera => {
            carrera.materias.forEach(materia => {
                if (materia.alumnosInscriptos.includes(alumno.id)) {
                    inscriptas.push({
                        id: materia.id,
                        nombre: materia.nombre,
                        carreraNombre: carrera.nombre,
                    });
                }
            });
        });

        setMateriasInscriptas(inscriptas);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setMateriasInscriptas([]);
        setSelectedAlumno(null);
    };

    // ⬅️ CAMBIO 4: Prepara los datos para la tabla usando carreraIdPrincipal
    const tableData = alumnos.map(alumno => {
        let carreraNombre = "N/A";
        
        // Usamos la ID guardada en el estado del alumno para buscar el nombre
        if (alumno.carreraIdPrincipal && CARRERAS_MAP[alumno.carreraIdPrincipal]) {
            carreraNombre = CARRERAS_MAP[alumno.carreraIdPrincipal].nombre;
        } 
        
        return {
            ...alumno,
            carrera: carreraNombre,
        };
    });


    return (
        <div className='max-w-5xl mx-auto bg-white shadow-sm rounded-lg border border-gray-100 p-8 mt-6'>
            <h1 className='text-2xl font-bold text-gray-800 mb-6'>
                Gestión de Alumnos
            </h1>

            <div className='flex flex-wrap gap-4 mb-8'>
                <button
                    onClick={() => toggleSection("ver")}
                    className={`px-5 py-2 rounded-md font-medium border transition-all ${
                        openSection === "ver"
                            ? "bg-indigo-600 text-white border-transparent"
                            : "bg-white text-indigo-600 border-indigo-600 hover:bg-indigo-50"
                    }`}
                >
                    Ver Alumnos
                </button>

                <button
                    onClick={() => toggleSection("agregar")}
                    className={`px-5 py-2 rounded-md font-medium border transition-all ${
                        openSection === "agregar"
                            ? "bg-indigo-600 text-white border-transparent"
                            : "bg-white text-indigo-600 border-indigo-600 hover:bg-indigo-50"
                    }`}
                >
                    Agregar Alumno
                </button>
            </div>

            {openSection === "ver" && (
                <div className='animate-fadeIn'>
                    <AdminTable
                        data={tableData} 
                        columns={[
                            { key: "id", label: "Legajo" },
                            { key: "nombre", label: "Nombre" },
                            { key: "email", label: "Correo" },
                            { key: "carrera", label: "Carrera Principal" },
                        ]}
                        onMaterias={handleViewMaterias}
                        /* onEdit={() => {}} 
                        onDelete={() => {}} */
                    />
                </div>
            )}

            {openSection === "agregar" && (
                <div className='animate-fadeIn'>
                    <AdminForm
                        title='Agregar nuevo alumno'
                        fields={fields}
                        onSubmit={handleAddAlumno}
                    />
                </div>
            )}

            {/* MODAL DE MATERIAS INSCRIPTAS */}
            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={`Materias inscriptas de: ${selectedAlumno?.nombre || '...'}`}
            >
                {materiasInscriptas.length > 0 ? (
                    <div className="space-y-3">
                        {materiasInscriptas.map((m) => (
                            <div key={m.id} className="p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                                <h4 className="font-semibold text-gray-800">{m.nombre}</h4>
                                <p className="text-sm text-gray-600 mt-0.5">
                                    Carrera: <span className="font-medium text-indigo-600">{m.carreraNombre}</span>
                                </p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500 italic">Este alumno no está inscripto en ninguna materia.</p>
                )}
            </Modal>

        </div>
    );
}
