
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [mensaje, setMensaje] = useState("Conectando con el servidor...");

  useEffect(() => {
    fetch("http://localhost:3000/api/prueba")
      .then((respuesta) => respuesta.json())
      .then((datos) => {
        setMensaje(datos.mensaje);
      })
      .catch(() => {
        setMensaje("No se pudo conectar con el servidor.");
      });
  }, []);

  return (
    <div>
      <h1>CanchaFácil</h1>
      <h2>Sistema de reservas de canchas deportivas</h2>
      <p>{mensaje}</p>
    </div>
  );
}

export default App;
