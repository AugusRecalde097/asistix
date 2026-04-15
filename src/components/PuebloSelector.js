import React from "react";
import { View, Text } from "react-native";
import { Picker } from "@react-native-picker/picker";

import usePueblos from "../hooks/usePueblos";
import { usePueblo } from "../context/PuebloContext";

export default function PuebloSelector() {
  const { pueblos, loading } = usePueblos();
  const { puebloSeleccionado, setPuebloSeleccionado } = usePueblo();

  function handleChange(puebloId) {
    const pueblo = pueblos.find(p => p.id === puebloId);
    setPuebloSeleccionado(pueblo);
  }

  return (
    <View style={{ margin: 10 }}>
{/*       <Text style={{ marginBottom: 5 }}>
        Seleccionar pueblo
      </Text> */}

      <View
        style={{
          borderWidth: 1,
          borderColor: "#ddd",
          borderRadius: 10,
          paddingHorizontal: 6
        }}
      >
        <Picker
          selectedValue={puebloSeleccionado?.id ?? null}
          onValueChange={handleChange}
        >
          <Picker.Item
            label="Seleccione un pueblo"
            value={null}
          />

          {pueblos.map((pueblo) => (
            <Picker.Item
              key={pueblo.id}
              label={`${pueblo.id} - ${pueblo.nombre}`}
              value={pueblo.id}
            />
          ))}
        </Picker>
      </View>
    </View>
  );
}