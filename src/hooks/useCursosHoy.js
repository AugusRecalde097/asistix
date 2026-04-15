import { useEffect, useState } from "react";
import { usePueblo } from "../context/PuebloContext";
import * as cursosRepo from "../repositories/cursosRepo";

export default function useCursosHoy() {
  const { puebloSeleccionado } = usePueblo();

  const [cursos, setCursos] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!puebloSeleccionado) return;

    cargarCursos();
  }, [puebloSeleccionado]);

  async function cargarCursos() {
    setLoading(true);

    try {
      const hoy = new Date().getDay();

      const data = await cursosRepo.getCursosPorDia(
        puebloSeleccionado.id,
        hoy
      );
      console.log(data)

      setCursos(data);
    } catch (error) {
      console.error("Error cargando cursos", error);
    } finally {
      setLoading(false);
    }
  }

  return {
    cursos,
    loading
  };
}