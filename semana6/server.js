const express = require('express');
const app = express();

const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('servidor funcionando correctamente');
});

app.post('/registro', (req, res) => {
    const { nombre, mensaje } = req.body;

    res.json({
        estado: "Datos recibidos",
        nombre: nombre,
        mensaje: mensaje
    });
});

app.post('/incidencia', (req, res) => {

  const tipo = req.body.tipo;
  const descripcion = req.body.descripcion;

  res.json({
    mensaje: "Incidencia registrada",
    tipo: tipo,
    descripcion: descripcion
  });

});

app.listen(PORT, () => {
    console.log(`Example app listening at http://localhost:${PORT}`);
});