import { useEffect, useState } from "react";
import * as pueblosRepo from "../repositories/pueblosRepo";

export default function usePueblos() {
  const [pueblos, setPueblos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarPueblos();
  }, []);

  async function cargarPueblos() {
    try {
      const data = await pueblosRepo.getPueblos();
      setPueblos(data);
    } catch (error) {
      console.error("Error cargando pueblos", error);
    } finally {
      setLoading(false);
    }
  }

  return {
    pueblos,
    loading
  };
}