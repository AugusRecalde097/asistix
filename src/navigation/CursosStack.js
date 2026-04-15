import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import CursosScreen from "../screens/CursosScreen";
import AlumnosScreen from "../screens/AlumnosScreen";
import AsistenciaScreen from "../screens/AsistenciaScreen";

const Stack = createNativeStackNavigator();

export default function CursosStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Cursos"
        component={CursosScreen}
        options={{ title: "Cursos" }}
      />

      <Stack.Screen
        name="Alumnos"
        component={AlumnosScreen}
        options={{ title: "Alumnos" }}
      />

      <Stack.Screen
        name="Asistencia"
        component={AsistenciaScreen}
        options={{ title: "Asistencia" }}
      />
    </Stack.Navigator>
  );
}