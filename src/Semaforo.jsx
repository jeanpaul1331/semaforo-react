import React from "react";

function Semaforo({ color }) {
  const estilos = {
    semaforo: {
      width: "100px",
      background: "black",
      padding: "15px",
      borderRadius: "20px",
      margin: "auto",
    },
    luz: (activo) => ({
      width: "60px",
      height: "60px",
      margin: "10px auto",
      borderRadius: "50%",
      background: activo,
      opacity: activo === "gray" ? 0.3 : 1,
    }),
  };

  return (
    <div style={estilos.semaforo}>
      <div
        style={estilos.luz(color === "rojo" ? "red" : "gray")}
      ></div>
      <div
        style={estilos.luz(color === "amarillo" ? "yellow" : "gray")}
      ></div>
      <div
        style={estilos.luz(color === "verde" ? "green" : "gray")}
      ></div>
    </div>
  );
}

export default Semaforo;
