const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Base de datos simulada en memoria
const libros = [
  { id: 1, titulo: 'Clean Code', stock: 5 },
  agotado = { id: 2, titulo: 'El Camino de los Reyes', stock: 0 },
  { id: 3, titulo: 'Arquitectura Limpia', stock: 3 }
];

// Ruta GET /api/libros/:id
app.get('/api/libros/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const libro = libros.find(l => l.id === id);

  if (libro && libro.stock > 0) {
    return res.status(200).json(libro);
  } else {
    return res.status(404).json({ error: 'Libro no encontrado o sin stock disponible.' });
  }
});

app.listen(PORT, () => {
  console.log(`Microservicio de Catálogo corriendo en http://localhost:${PORT}`);
});