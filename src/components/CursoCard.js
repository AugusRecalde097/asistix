import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function CursoCard({ curso }) {
  const navigation = useNavigation();

  function abrirCurso() {
    navigation.navigate("Cursos", {
      screen: "Alumnos",
      params: {
        cursoId: curso.id, 
        cursoName: curso.nombre
      }
    });
  }

  return (
    <TouchableOpacity
      onPress={abrirCurso}
      style={{
        backgroundColor: "white",
        padding: 16,
        marginHorizontal: 10,
        marginVertical: 6,
        borderRadius: 10,
        elevation: 2
      }}
    >
      <Text style={{ fontSize: 16, fontWeight: "bold" }}>
       {curso.id} - {curso.nombre}
      </Text>

      <Text>
        {curso.hora_inicio} - {curso.hora_fin}
      </Text>

      <Text>
        {curso.cantidad_alumnos} alumnos
      </Text>
    </TouchableOpacity>
  );
}