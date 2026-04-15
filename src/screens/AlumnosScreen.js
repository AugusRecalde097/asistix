import React from "react";
import { View, Text, FlatList, Button } from "react-native";

import Screen from "../components/layout/Screen";
import AlumnoItem from "../components/AlumnoItem";
import useAlumnosCurso from "../hooks/useAlumnosCurso";
import * as alumnosRepo from "../repositories/alumnosRepo";

export default function AlumnosScreen({ route }) {
  const { cursoId, cursoName } = route.params;

  const {
    alumnos,
    loading,
    toggleAsistencia,
      guardarAsistencia
  } = useAlumnosCurso(cursoId);

  const handleAdd = async () =>{
    await alumnosRepo.createAlumno({
      curso_id : 6,
      nombre_completo: "Tiago Constantin",
      dni: '12345678',
      fecha_nacimiento: '07-05-1997'
    })
  }
  return (
    <Screen>
      {/* <Button title="Agregar alumno" onPress={handleAdd}/> */}
      {<Text style={{paddingHorizontal: 20, fontSize: 20, fontWeight: "bold" }} >{cursoName}</Text>}
      <FlatList
        data={alumnos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <AlumnoItem
            alumno={item}
            onToggle={toggleAsistencia}
          />
        )}
        ListEmptyComponent={
          !loading && (
            <Text style={{ margin: 10 }}>
              No hay alumnos en este curso
            </Text>
          )
        }
        contentContainerStyle={{ paddingBottom: 40 }}
      />
            <View style={{ margin: 10 }}>
        <Button
          title="Guardar asistencia"
          onPress={guardarAsistencia}
        />
      </View>
    </Screen>
  );
}