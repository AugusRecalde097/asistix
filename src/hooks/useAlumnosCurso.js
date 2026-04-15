import { useEffect, useState } from "react";
import * as alumnosRepo from "../repositories/alumnosRepo";
import * as asistenciaRepo from "../repositories/asistenciaRepo";

export default function useAlumnosCurso(cursoId) {
  const [alumnos, setAlumnos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!cursoId) return;

    cargarAlumnos();
  }, [cursoId]);

  async function cargarAlumnos() {
    try {
      const data = await alumnosRepo.getAlumnosByCurso(cursoId);

        const alumnosConEstado = data.map(a => ({
        ...a,
        estado: "PRESENTE"
        }));

      setAlumnos(alumnosConEstado);
    } catch (error) {
      console.error("Error cargando alumnos", error);
    } finally {
      setLoading(false);
    }
  }

function toggleAsistencia(alumnoId) {
  setAlumnos(prev =>
    prev.map(a =>
      a.id === alumnoId
        ? {
            ...a,
            estado: a.estado === "PRESENTE"
              ? "AUSENTE"
              : "PRESENTE"
          }
        : a
    )
  );
}
function obtenerFechaHoy() {
  return new Date().toISOString().split("T")[0];
}
  async function guardarAsistencia(cursoId, alumnos) {
  const asistencias = alumnos.map(a => ({
    alumnoId: a.id,
    presente: a.presente
  }));

  const fecha = obtenerFechaHoy();

  await asistenciaRepo.guardarAsistencia({
    cursoId,
    fecha,
    asistencias
  });
}

  return {
    alumnos,
    loading,
    toggleAsistencia,
    guardarAsistencia: () => guardarAsistencia(cursoId, alumnos)
  };
}