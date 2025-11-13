// Servidor Express para servir archivos estáticos de la carpeta build
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Servir archivos estáticos desde la carpeta build
app.use(express.static(path.join(__dirname, '.')));

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

