import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "../screens/HomeScreen";
import CursosStack from "./CursosStack";
import SettingsScreen from "../screens/SettingsScreen";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false, 
            tabBarStyle: {
      paddingBottom: 4
    }
      }}
    >
      <Tab.Screen
        name="Inicio"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Cursos"
        component={CursosStack}
      />

      <Tab.Screen
        name="Configuracion"
        component={SettingsScreen}
      />
    </Tab.Navigator>
  );
}