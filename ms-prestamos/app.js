const express = require('express');
const app = express();

app.use(express.json());
const PORT = 3001;

// Ruta POST /api/prestamos con comunicación sincrónica
app.post('/api/prestamos', async (req, res) => {
  const { id_libro, nombre_usuario } = req.body;

  if (!id_libro || !nombre_usuario) {
    return res.status(400).json({ error: 'Se requiere id_libro y nombre_usuario.' });
  }

  try {
    // Petición HTTP sincrónica hacia el microservicio de catálogo usando fetch nativo
    const respuestaCatalogo = await fetch(`http://localhost:3000/api/libros/${id_libro}`);

    if (respuestaCatalogo.ok) {
      const libro = await respuestaCatalogo.json();
      
      // Lógica de préstamo aprobado
      return res.status(201).json({
        mensaje: 'Préstamo aprobado con éxito',
        detalle: {
          usuario: nombre_usuario,
          libro: libro.titulo
        }
      });
    } else {
      // Si el catálogo responde 404
      return res.status(400).json({ error: 'El libro no está disponible o no existe.' });
    }

  } catch (error) {
    // Tolerancia a fallos si el servicio de catálogo está caído
    return res.status(500).json({ error: 'El servicio de catálogo no responde. Intente más tarde.' });
  }
});

app.listen(PORT, () => {
  console.log(`Microservicio de Préstamos corriendo en http://localhost:${PORT}`);
});