import React, { useState } from "react";

// Componente principal de la aplicación
function App() {
  // Estado para almacenar las citas
  const [citas, setCitas] = useState([]);

  // Estados para el formulario
  const [nombre, setNombre] = useState("");
  const [fecha, setFecha] = useState("");
  const [mensaje, setMensaje] = useState("");

  // Función para agregar una cita
  const agregarCita = (e) => {
    e.preventDefault();

    const nuevaCita = {
      nombre,
      fecha,
    };

    setCitas([...citas, nuevaCita]);

    // Mensaje de confirmación
    setMensaje("Cita agregada correctamente.");

    // Limpiar formulario
    setNombre("");
    setFecha("");
  };

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial",
        maxWidth: "700px",
        margin: "0 auto",
      }}
    >
      <h1 style={{ color: "#0d6efd" }}>Gestión de Citas Médicas</h1>
      <p>Frontend desarrollado con React JS para el proyecto formativo.</p>

      <hr />

      <h2>Formulario de Registro</h2>

      {mensaje && (
        <p style={{ color: "green", fontWeight: "bold" }}>{mensaje}</p>
      )}

      {/* Formulario */}
      <form onSubmit={agregarCita}>
        <div style={{ marginBottom: "15px" }}>
          <label><strong>Nombre del paciente:</strong></label><br />
          <input
            type="text"
            placeholder="Ingrese el nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label><strong>Fecha de la cita:</strong></label><br />
          <input
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <button
          type="submit"
          style={{
            backgroundColor: "#0d6efd",
            color: "white",
            padding: "10px 16px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Agregar Cita
        </button>
      </form>

      <hr />

      {/* Lista de citas */}
      <h2>Lista de Citas Registradas</h2>

      {citas.length === 0 ? (
        <p>No hay citas registradas todavía.</p>
      ) : (
        <ul>
          {citas.map((cita, index) => (
            <li key={index}>
              {cita.nombre} - {cita.fecha}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;