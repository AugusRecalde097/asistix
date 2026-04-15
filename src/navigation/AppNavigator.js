import React from "react";
import { NavigationContainer } from "@react-navigation/native";

import TabNavigator from "./TabNavigator";
import { PuebloProvider } from "../context/PuebloContext";

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <PuebloProvider>
        <TabNavigator />
      </PuebloProvider>
    </NavigationContainer>
  );
}