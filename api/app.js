// Forzar el directorio actual para evitar errores de rutas en IONOS
process.chdir(__dirname);

// Llamar al archivo index compilado dentro de dist
require('./dist/index.js');