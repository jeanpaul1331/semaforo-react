import React, { useState } from "react";
import Semaforo from "./Semaforo";

function App() {
  const [color, setColor] = useState("rojo"); // Estado inicial

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>🚦 Simulador de Semáforo</h1>

      <div style={{ margin: "20px" }}>
        <button onClick={() => setColor("rojo")}>Rojo</button>
        <button onClick={() => setColor("amarillo")}>Amarillo</button>
        <button onClick={() => setColor("verde")}>Verde</button>
      </div>

      {/* Componente hijo */}
      <Semaforo color={color} />
    </div>
  );
}

export default App;

