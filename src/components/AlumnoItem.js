import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

export default function AlumnoItem({ alumno, onToggle }) {
  return (
    <TouchableOpacity
      onPress={() => onToggle(alumno.id)}
      style={{
        backgroundColor: alumno.presente ? "#DFF5E1" : "#FDBCB4",
        padding: 14,
        marginHorizontal: 10,
        marginVertical: 4,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#eee"
      }}
    >
      <Text style={{ fontSize: 16 }}>
        {alumno.nombre_completo}
      </Text>

      <Text style={{ marginTop: 3 }}>
        {alumno.estado === "PRESENTE" ? "Presente" : "Ausente"}
      </Text>
    </TouchableOpacity>
  );
}