import React, { createContext, useState, useContext } from "react";

const PuebloContext = createContext();

export function PuebloProvider({ children }) {
  const [puebloSeleccionado, setPuebloSeleccionado] = useState(null);

  return (
    <PuebloContext.Provider
      value={{
        puebloSeleccionado,
        setPuebloSeleccionado
      }}
    >
      {children}
    </PuebloContext.Provider>
  );
}

export function usePueblo() {
  return useContext(PuebloContext);
}