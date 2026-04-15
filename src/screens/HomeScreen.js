import React, { useEffect } from "react";
import { View, Text, FlatList } from "react-native";

import Screen from "../components/layout/Screen";
import PuebloSelector from "../components/PuebloSelector";
import CursoCard from "../components/CursoCard";

import { usePueblo } from "../context/PuebloContext";
import useCursosHoy from "../hooks/useCursosHoy";
import { createCurso } from "../repositories/cursosRepo";

export default function HomeScreen() {
  const { puebloSeleccionado } = usePueblo();
  const { cursos, loading } = useCursosHoy();

/*   useEffect( () => {
    createCurso({
      dia_semana: 6,
      hora_fin: '14:40',
      hora_inicio: '14:00',
      nombre: '3º II',
      pueblo_id: 1
    })
    
  }, []) */

  return (
    <Screen>
      <PuebloSelector />
        <Text style={{ margin: 10 }}>
         Lista de cursos
        </Text>
      {!puebloSeleccionado && (
        <Text style={{ margin: 10 }}>
          Selecciona un pueblo
        </Text>
      )}

      {puebloSeleccionado && (
        <FlatList
          data={cursos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <CursoCard curso={item} />
          )}
          ListEmptyComponent={
            !loading && (
              <Text style={{ margin: 10 }}>
                No hay cursos hoy
              </Text>
            )
          }
        />
      )}
    </Screen>
  );
}