import { useState } from "react";

function App() {
  const [materias, setMaterias] = useState([]);
  const [inscripciones, setInscripciones] = useState([]);

  // Estados del formulario
  const [nombre, setNombre] = useState("");
  const [dni, setDni] = useState("");
  const [materiaId, setMateriaId] = useState("");
  const [mensajeError, setMensajeError] = useState("");

  // 1. Consultar materias y cupos (GET /api/materia)
  async function consultarMaterias() {
    const res = await fetch("http://localhost:3005/api/materia");
    const data = await res.json();
    setMaterias(data);
  }

  // 2. Consultar listado de inscripciones (GET /api/inscripciones)
  async function consultarInscripciones() {
    const res = await fetch("http://localhost:3005/api/inscripciones");
    const data = await res.json();
    setInscripciones(data);
  }

  // 3. Enviar formulario de inscripción (POST /api/inscripcion)
  async function inscribirAlumno(e) {
    e.preventDefault();
    setMensajeError("");

    const res = await fetch("http://localhost:3005/api/inscripcion", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, dni, materiaId }),
    });

    const data = await res.json();

    // Si el servidor devolvió un error (sin cupo, duplicado o faltan datos), lo mostramos
    if (!res.ok) {
      setMensajeError(data.error);
      return;
    }

    // Limpiar campos y actualizar listas en pantalla
    setNombre("");
    setDni("");
    setMateriaId("");
    consultarMaterias();
    consultarInscripciones();
  }

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Gestion de Inscripciones</h1>

      {/* SECCION 1: CONSULTA DE MATERIAS Y CUPOS */}
      <h2>1. Materias y Cupos</h2>
      <button onClick={consultarMaterias}>Consultar Materias y Cupos</button>
      <ul>
        {materias.map((m) => (
          <li key={m.id}>
            <strong>{m.nombre}</strong> - Cupos disponibles: {m.cupo}
          </li>
        ))}
      </ul>

      <hr />

      {/* SECCION 2: FORMULARIO DE INSCRIPCION */}
      <h2>2. Inscribir Alumno</h2>
      <form onSubmit={inscribirAlumno}>
        <div>
          <input
            type="text"
            placeholder="Nombre y Apellido"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>
        <br />
        <div>
          <input
            type="text"
            placeholder="DNI"
            value={dni}
            onChange={(e) => setDni(e.target.value)}
          />
        </div>
        <br />
        <div>
          <select value={materiaId} onChange={(e) => setMateriaId(e.target.value)}>
            <option value="">-- Seleccione una materia --</option>
            {materias.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nombre} (Cupos: {m.cupo})
              </option>
            ))}
          </select>
        </div>
        <br />
        <button type="submit">Inscribir</button>
      </form>

      {/* Mensaje de alerta si falla alguna restricción */}
      {mensajeError && <p style={{ color: "red", fontWeight: "bold" }}>{mensajeError}</p>}

      <hr />

      {/* SECCION 3: LISTADO DE INSCRIPCIONES */}
      <h2>3. Listado de Inscriptos</h2>
      <button onClick={consultarInscripciones}>Actualizar Listado</button>
      <ul>
        {inscripciones.map((item) => (
          <li key={item.id}>
            Alumno: <strong>{item.nombre}</strong> (DNI: {item.dni}) - Materia: <strong>{item.materia}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;