const express = require("express");
const app = express();
const port = 3005;

app.use(express.json());


app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "*");
  next();
});


const materias = [
  { id: 1, nombre: "Programacion", cupo: 2 },
  { id: 2, nombre: "Base de Datos", cupo: 3 },
  { id: 3, nombre: "Matematica", cupo: 1 },
];

const inscripciones = [];


app.get("/api/materia", (req, res) => {
  res.json(materias);
});


app.get("/api/inscripciones", (req, res) => {
  res.json(inscripciones);
});

o
app.post("/api/inscripcion", (req, res) => {
  const { nombre, dni, materiaId } = req.body;

  
  if (!nombre || !dni || !materiaId) {
    return res.status(400).json({ error: "Todos los datos son obligatorios" });
  }

  
  const materia = materias.find((m) => m.id === Number(materiaId));
  if (!materia) {
    return res.status(404).json({ error: "La materia no existe" });
  }

  
  const yaInscripto = inscripciones.find(
    (i) => i.dni === dni && i.materiaId === Number(materiaId)
  );
  if (yaInscripto) {
    return res.status(400).json({ error: "El alumno ya esta inscripto en esta materia" });
  }

  
  if (materia.cupo <= 0) {
    return res.status(400).json({ error: "No quedan cupos disponibles en esta materia" });
  }

  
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