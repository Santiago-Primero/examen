const express = require("express");
const app = express();
const port = 3005;

app.use(express.json());

// Permisos CORS para que React se conecte sin bloqueos
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "*");
  next();
});

// Datos almacenados en memoria: Materias con cupos limitados
const materias = [
  { id: 1, nombre: "Programacion", cupo: 2 },
  { id: 2, nombre: "Base de Datos", cupo: 3 },
  { id: 3, nombre: "Matematica", cupo: 1 },
];

const inscripciones = [];

// 1. GET /api/materia -> Devuelve las materias y sus cupos actuales
app.get("/api/materia", (req, res) => {
  res.json(materias);
});

// 2. GET /api/inscripciones -> Devuelve el listado de inscriptos
app.get("/api/inscripciones", (req, res) => {
  res.json(inscripciones);
});

// 3. POST /api/inscripcion -> Valida restricciones e inscribe al alumno
app.post("/api/inscripcion", (req, res) => {
  const { nombre, dni, materiaId } = req.body;

  // Validación 1: Datos personales completos
  if (!nombre || !dni || !materiaId) {
    return res.status(400).json({ error: "Todos los datos son obligatorios" });
  }

  // Buscar la materia elegida
  const materia = materias.find((m) => m.id === Number(materiaId));
  if (!materia) {
    return res.status(404).json({ error: "La materia no existe" });
  }

  // Validación 2: No puede inscribirse dos veces el mismo alumno (mismo DNI) en la misma materia
  const yaInscripto = inscripciones.find(
    (i) => i.dni === dni && i.materiaId === Number(materiaId)
  );
  if (yaInscripto) {
    return res.status(400).json({ error: "El alumno ya esta inscripto en esta materia" });
  }

  // Validación 3: No debe superar el cupo
  if (materia.cupo <= 0) {
    return res.status(400).json({ error: "No quedan cupos disponibles en esta materia" });
  }

  // Descontar 1 cupo y guardar la inscripción
  materia.cupo = materia.cupo - 1;

  const nuevaInscripcion = {
    id: inscripciones.length + 1,
    nombre: nombre,
    dni: dni,
    materia: materia.nombre,
    materiaId: materia.id,
  };

  inscripciones.push(nuevaInscripcion);
  res.json(nuevaInscripcion);
});

app.listen(port, () => {
  console.log("Servidor corriendo en http://localhost:" + port);
});