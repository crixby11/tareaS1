//Importar Express
const express = require('express');

//Crear la aplicación de Express    
const app = express();

//Mensaje simple 
app.get('/', (req, res) => {
    res.send('Hola mundo!');
});

app.use((req, res) => {
    res.status(404).send('Página no encontrada');
});

//Iniciar el servidor en el puerto 3000
const PORT =3000;
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});