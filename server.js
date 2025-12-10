// server.js - Timestamp Microservice for FreeCodeCamp
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Permite peticiones desde el navegador durante testing
app.use(express.static('public')); // Sirve archivos estáticos desde la carpeta 'public'

// Ruta principal - Página de inicio
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// API endpoint - ¡ESTA ES LA RUTA PRINCIPAL DEL PROYECTO!
app.get('/api/:date?', (req, res) => {
  let dateString = req.params.date;
  
  // Si no hay parámetro de fecha, usar fecha actual (Tests 7 y 8)
  if (!dateString) {
    const currentDate = new Date();
    return res.json({
      unix: currentDate.getTime(),
      utc: currentDate.toUTCString()
    });
  }
  
  // Verificar si el parámetro es un número (Unix timestamp)
  // new Date(numero) interpreta números como milisegundos desde 1970
  if (!isNaN(dateString) && /^\d+$/.test(dateString)) {
    dateString = parseInt(dateString);
  }
  
  // Crear objeto Date (Test 5: manejar fechas parseables por new Date())
  const date = new Date(dateString);
  
  // Verificar si la fecha es válida (Test 6: fecha inválida)
  if (date.toString() === 'Invalid Date') {
    return res.json({ error: "Invalid Date" });
  }
  
  // Test 2 y 3: Respuesta para fecha válida
  res.json({
    unix: date.getTime(), // Unix timestamp en milisegundos
    utc: date.toUTCString() // Formato: "Thu, 01 Jan 1970 00:00:00 GMT"
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Timestamp Microservice running on port ${PORT}`);
  console.log(`Test the API at: http://localhost:${PORT}/api/`);
  console.log(`Visit the homepage at: http://localhost:${PORT}/`);
});

module.exports = app; // Para testingmkdir public