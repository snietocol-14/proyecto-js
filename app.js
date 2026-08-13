const express = require('express');
const app = express();
const port = 3000;

app.get("/", (_, res) => {
    res.send("Hola , estamos aprendiendo express con la ficha 3407184");
});

const aprendices = [{
        "nombre": "Sofia",
        "edad": "19",
        "correo": "sofia@gmail.com",
        "foto": "sofia.jpg"
    }, {
        "nombre": "Pepe",
        "edad": "20",
        "correo": "pepe@gmail.com",
        "foto": "pepe.jpg"
    }, {
        "nombre": "Juan",
        "edad": "21",
        "correo": "juan@gmail.com",
        "foto": "juan.jpg"
    }];

app.get("/aprendices", (req, res) => {
    res.json(aprendices)
});

app.get("/aprendices/:nombre", (req, res) => {
    const nombre = req.params.nombre;
    res.json(aprendices.find(aprendiz => aprendiz.nombre === nombre));
});

app.listen(port, () => {
    console.log( `Servidor en funcionamiento en el puerto: ${port} `);
}); 
